"""Build the static lesson index and CPython demonstrations without executing learner code."""
import ast
import dis
import io
import json
import subprocess
import sys
import tokenize
import types
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = """
import {lessons,catalogue} from './dist/data.js'
import {course} from './dist/course.js'
import {chain,roots} from './dist/roots.js'
console.log(JSON.stringify({roots,catalogue,rows:lessons.map(l=>({
  id:l.id, name:l.name, model:l.model, domain:l.domain,
  links:l.parts.map(p=>p.id), keys:chain(l), levels:course(l)
}))}))
"""


def trace(code):
    tokens = [f'{tokenize.tok_name[t.type]}  {t.string}' for t in
              tokenize.generate_tokens(io.StringIO(code).readline) if t.string.strip()]
    tree = ast.parse(code)
    ops = dis.get_instructions(compile(tree, '<lesson>', 'exec'))
    return dict(source=code, tokens='\n'.join(tokens), tree=ast.dump(tree, indent=2),
                bytecode='\n'.join(f'{i.offset:3} {i.opname} {i.argval.co_name if isinstance(i.argval, types.CodeType) else i.argrepr}' for i in ops))


def build():
    data = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', SOURCE], cwd=ROOT))
    rows = data['rows']
    lookup = {r['id']: r for r in rows}
    if len(lookup) != len(rows):
        raise ValueError('Duplicate lesson identifier')
    graph = {}
    report = ['# Lesson audit', '', 'Actions describe visual design priorities. Structural checks cannot assess comprehension.', '',
              '|Lesson|Domain|Scene|Action|Stages|Prerequisites|Links|', '|---|---|---|---|---|---|---|']
    for r in rows:
        key, levels, needs = r['id'], r['levels'], r['keys']
        if len(levels) != 6 or any(not level for level in levels):
            raise ValueError(key + ' missing level')
        for card in sum(levels, []):
            if not all(isinstance(x, str) and x.strip() for x in card):
                raise ValueError(key + ' empty card')
        for i, term in enumerate(needs):
            if not set(data['roots'][term]['needs']) <= set(needs[:i]):
                raise ValueError(key + ' dependency order')
        for link in r['links']:
            if link not in lookup or link == key:
                raise ValueError(f'{key} invalid link {link}')
        # Rank follow-up lessons by shared prerequisites and explicit links.
        peers = sorted((p for p in rows if p['id'] != key and p['domain'] == r['domain']),
                       key=lambda p: (p['id'] in r['links'], len(set(needs) & set(p['keys'])) /
                                      max(1, len(set(needs) | set(p['keys'])))), reverse=True)
        graph[key] = [p['id'] for p in peers[:4]]
        action = ('Expand' if key in ('laptop','cpu','cache','motherboard') else
                  'Replace default with flow' if r['model']=='flow' else
                  'Improve' if r['model'] in ('neural','network','vectors') else 'Retain')
        report.append(f"|{r['name']}|{r['domain']}|{r['model']}|{action}|{len(levels[3])}|{', '.join(needs)}|{', '.join(r['links'])}|")
    report.extend(['', '## Remaining catalogue', ''] + [f"- {c['domain']} / {c['topic']}" for c in data['catalogue'] if not c['id']])
    examples = [trace(s) for s in ['print("Hello World")','price = 7\nprint(price * 5)','def double(x):\n    return 2 * x\nprint(double(6))']]
    result = dict(version=sys.version.split()[0], examples=examples, graph=graph)
    (ROOT/'dist/compiled.js').write_text('export default '+json.dumps(result,indent=1)+'\n')
    (ROOT/'curriculum/AUDIT.md').write_text('\n'.join(report)+'\n')
    print(len(graph), 'lessons indexed')


if __name__ == '__main__':
    build()
