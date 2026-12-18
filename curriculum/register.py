"""Build a private, reproducible inventory, including unimplemented catalogue entries."""
import json,sqlite3,subprocess,re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sql=sqlite3.connect(':memory:')
sql.executescript((root/'curriculum/audit.sql').read_text())
payload=subprocess.check_output(['node','--input-type=module','-e',"""
import {order,needs,stage,units} from './dist/road.js'
import {catalogue,byId} from './dist/data.js'
import {course} from './dist/course.js'
import {stages} from './dist/traces.js'
import {words} from './dist/tutor.js'
console.log(JSON.stringify([catalogue, Object.keys(words), order.map(id=>{
 const l=byId[id],s=stage(id),all=course(l)
 return [id,s+1,units[s].title,needs(id),l.name,l.model,all.flat(),stages(l,all,0)]
})]))
"""],cwd=root)
catalogue,known,rows=json.loads(payload)
assert {r[0] for r in rows}=={x['id'] for x in catalogue if x['id']}
for i,(key,s,category,needs,name,model,cards,trace) in enumerate(rows):
    sql.execute('insert into lesson values(?,?,?,?)',(key,s,i,name))
    sql.executemany('insert into requirement values(?,?)',[(key,p) for p in needs])
    sql.executemany('insert into passage values(?,?,?)',[(key,k,v) for k,v in cards])
assert not sql.execute('select * from misplaced').fetchall()
assert len(sql.execute('select * from stage_summary').fetchall())==14
report=['# Curriculum audit register','','Automated review flags indicate where an editor should inspect. Repeated source passages may feed different presentations. Acronyms are candidates for review. Route coverage is separate from button, audio and comprehension tests.','',
'|Topic|Category|Prerequisites|Editorial risk|Terms to review|Repeated source blocks|Visual|Control review|Missing or next work|Implementation|Verification|',
'|---|---|---|---|---|---|---|---|---|---|---|']
for key,s,category,needs,name,model,cards,trace in rows:
    terms=set(re.findall(r'\b[A-Z]{2,}\b',' '.join(x[1] for x in cards)))-set(known)
    count=sql.execute('select count(*) from repetitions where lesson=?',(key,)).fetchone()[0]
    shallow=[x[0] for x in trace if len(x[2].split())<9]
    review='Expand '+', '.join(shallow) if shallow else 'Check transfer question with a beginner'
    report.append(f"|{name}|{s}. {category}|{', '.join(needs)}|{'Short stage' if shallow else 'Needs editorial review'}|{', '.join(sorted(terms))}|{count}|{model}|{'Keep camera' if s==2 else 'Review controls'}|{review}|Guided|Route checked in browser, full interactions pending|")
for c in catalogue:
    if not c['id']:
        report.append(f"|{c['topic']}|{c['domain']}|Unmapped|Missing lesson|Pending|—|Undesigned|No controls|Author and validate|Planned|No route|")
(root/'curriculum/REGISTER.md').write_text('\n'.join(report)+'\n')
print(len(rows),'guided lessons,',len(catalogue),'catalogue entries,',len(sql.execute('select * from requirement').fetchall()),'dependency edges')
