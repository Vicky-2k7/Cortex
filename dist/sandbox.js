// No eval, network, real files, subprocesses or command substitution.
const initial={'/':null,'/lab':null,'/lab/notes.txt':'rain today\nsun tomorrow\nrain later','/lab/names.txt':'Zoe\nAri\nAri','/lab/app.js':'console.log("Hello from Cortex")','/lab/package.json':'{"scripts":{"dev":"vite","build":"vite build"},"devDependencies":{"vite":"^5.0.0"}}','/lab/requirements.txt':'requests'}
export function fresh(){return {cwd:'/lab',files:{...initial},git:null,installed:[],containers:[],venv:false,distro:'Stopped',env:{HOME:'/lab'}}}
export const modes={
 Bash:['pwd','ls -a','cat notes.txt','grep -n rain notes.txt','mkdir practice','cp notes.txt practice/copy.txt','cd practice','ls','cd ..','cat notes.txt | sort','echo hello > greeting.txt','rm greeting.txt'],
 CMD:['cd','dir','type notes.txt','mkdir archive','copy notes.txt backup.txt','move backup.txt archive','cd archive','dir','cd ..','del archive/backup.txt'],
 PowerShell:['Get-Location','Get-ChildItem','Get-Content notes.txt','Copy-Item notes.txt backup.txt -WhatIf','Copy-Item notes.txt backup.txt','Get-Process | Select-Object Name','Remove-Item backup.txt -WhatIf'],
 Ubuntu:['apt show tree'],Fedora:['dnf info bash'],Arch:['pacman -Si bash'],
 WSL:['wsl --list --verbose','wsl --distribution Ubuntu --exec pwd','wsl --status','wsl --shutdown'],
 Git:['git init','git status','git add notes.txt','git commit -m "Start"','git branch study','git switch study','echo updated > notes.txt','git add notes.txt','git commit -m "Edit"','git switch main','git merge study','git log --oneline'],
 'Node.js':['node app.js','npm run','npm install','npm list','npm run dev','npm run build'],
 Python:['python -m venv .venv','source .venv/bin/activate','pip install requests','pip list','pip show requests','deactivate'],
 SQLite:['SELECT 2 + 3;','SELECT * FROM balances;','BEGIN;','UPDATE balances SET amount = 60 WHERE id = 1;','SELECT * FROM balances;','ROLLBACK;','SELECT * FROM balances;'],
 Docker:['docker image ls','docker run --rm hello-world','docker run hello-world','docker container ls -a']
}
for(const d of ['Ubuntu','Fedora','Arch'])modes[d].push(...modes.Bash)
function fail(msg){throw new Error(msg)}
function run(s,line,mode){
 const win=['CMD','PowerShell','WSL'].includes(mode)
 const path=p=>{if(!p)fail('Supply a name. Try notes.txt.')
 const a=p.replaceAll('\\','/').replace(/^C:/i,''),parts=a.startsWith('/')?[]:s.cwd.split('/').filter(Boolean)
 for(const k of a.split('/')){if(k==='..')parts.pop();else if(k&&k!=='.')parts.push(k)}
 return '/'+parts.join('/')}
 const f=s.files,read=k=>typeof f[k]==='string'?f[k]:fail('No readable file at '+k+'. List the folder first.')
 function put(k,v,replace=false){if(!replace&&Object.hasOwn(f,k))fail('Already exists. Choose a new name.');if(f[k]===null||f[k.slice(0,k.lastIndexOf('/'))||'/']!==null)fail('Check the parent folder and target.');f[k]=v}
 const row=line.trim().match(/"[^"]*"|'[^']*'|\S+/g)?.map(x=>x.replace(/^(['"])(.*)\1$/,'$2'))||[]
 let [c,...a]=row;if(!c)fail('Type a command or choose a suggestion.')
 const lower=c.toLowerCase(),args=a.join(' '),display=p=>win?'C:'+p.replaceAll('/','\\'):p
 if(win)c=lower
 const short=mode==='CMD'?{dir:'ls',type:'cat',copy:'cp',move:'mv',ren:'mv',del:'rm',cls:'clear'}:mode==='PowerShell'?{'get-childitem':'ls','get-location':'pwd','set-location':'cd','get-content':'cat','copy-item':'cp','move-item':'mv','remove-item':'rm','clear-host':'clear'}:{}
 if(mode==='CMD'&&['ls','pwd','cat','rm','mv','cp'].includes(c))fail('This is CMD. Use Compare to find the Windows spelling.')
 c=short[c]||c
 if(a.includes('-WhatIf')&&mode==='PowerShell'){run(structuredClone(s),line.replace(' -WhatIf',''),mode);return 'Preview only. No change to '+a[0]}
 if(line==='Get-Process | Select-Object Name'&&mode==='PowerShell')return 'Name\n----\nShell\nEditor'
 if(line==='cat notes.txt | sort'&&!win)return read(path('notes.txt')).split('\n').sort().join('\n')
 if(c==='echo'&&a.length===3&&['>','>>'].includes(a[1])){const k=path(a[2]);put(k,(a[1]==='>>'&&f[k]?f[k]+'\n':'')+a[0],true);return ''}
 if(c==='echo'&&!/[|><]/.test(args))return args
 if(c==='clear'&&!args)return ''
 if(c==='pwd'&&!args||c==='cd'&&!args&&mode==='CMD')return display(s.cwd)
 if(c==='cd'&&a.length<=1){let k=path(a[0]||'/lab');if(f[k]!==null)fail('Folder not found. Check spelling or go up with cd ..');s.cwd=k;return ''}
 if(c==='ls'&&['','-a'].includes(args)){let prefix=s.cwd==='/'?'/':s.cwd+'/';return Object.keys(f).filter(k=>k.startsWith(prefix)&&k!==prefix&&!k.slice(prefix.length).includes('/')&&(win||args||!k.slice(prefix.length).startsWith('.'))).map(k=>k.slice(prefix.length)+(f[k]===null?win?' <DIR>':'/':'')).join('\n')}
 if(c==='cat'&&a.length===1)return read(path(a[0]))
 if(c==='grep'&&a.length===3&&a[0]==='-n')return read(path(a[2])).split('\n').map((x,i)=>x.includes(a[1])?(i+1)+':'+x:'').filter(Boolean).join('\n')||fail('No matching lines. Try rain.')
 if(c==='mkdir'&&a.length===1){put(path(a[0]),null);return ''}
 if(c==='touch'&&!win&&a.length===1){let k=path(a[0]);if(!Object.hasOwn(f,k))put(k,'');return ''}
 if(['cp','mv'].includes(c)){if(['-i','/-y'].includes(a[0]))a.shift();if(a.length!==2)fail('Give a source and destination.');let k=path(a[0]),to=path(a[1]);if(f[to]===null)to+='/'+k.split('/').pop();put(to,read(k));if(c==='mv')delete f[k];return ''}
 if(c==='rm'&&a.length===1&&!args.startsWith('-')){const k=path(args);read(k);delete f[k];return ''}
 if(c==='git'&&mode==='Git'){
 const g=s.git,sub=a[0],name=a[1]
 if(args==='init'){if(g)fail('Already initialized.');s.git={branch:'main',branches:{main:[]},index:{},n:0};return 'Initialized empty practice repository'}
 if(!g)fail('Start a repository with git init.')
 const commits=g.branches[g.branch],saved=commits.at(-1)?.snapshot||{}
 const status=()=>Object.keys({...saved,...g.index,...f}).filter(k=>k.startsWith('/lab/')&&f[k]!==null).map(k=>[k,saved[k]!==g.index[k],g.index[k]!==f[k]])
 if(args==='status')return 'On branch '+g.branch+'\n'+(status().filter(x=>x[1]||x[2]).map(([k,i,w])=>[k,i?'staged':'',w?(g.index[k]===undefined?'untracked':'changed'):''].join(' ')).join('\n')||'clean')
 if(sub==='add'&&a.length===2){const k=path(name);g.index[k]=read(k);return ''}
 if(sub==='reset'&&name==='--'&&a.length===3){const k=path(a[2]);if(k in saved)g.index[k]=saved[k];else delete g.index[k];return ''}
 if(sub==='commit'&&name==='-m'&&a.length===3){if(!status().some(x=>x[1]))fail('No staged changes. Try git add notes.txt.');const title='C'+(++g.n)+' '+a[2];commits.push({title,snapshot:{...g.index}});return title}
 if(args==='log --oneline')return commits.map(x=>x.title).reverse().join('\n')||'No commits'
 if(args==='branch')return Object.keys(g.branches).map(b=>(b===g.branch?'* ':'  ')+b).join('\n')
 if(a.length===2&&/^[a-z][\w-]*$/.test(name)){
 if(sub==='branch'){if(!commits.length||name in g.branches)fail('Make a first commit and choose a new name.');g.branches[name]=commits.slice();return ''}
 if(['switch','checkout','merge'].includes(sub)){
 if(!Object.hasOwn(g.branches,name))fail('Unknown branch. Use git branch.')
 const target=g.branches[name];if(status().some(([k,i,w])=>i||w&&k in saved))fail('Save edits before switching.')
 if(sub==='merge'&&!commits.every((x,i)=>target[i]?.title===x.title))fail('This lab models fast-forward merges only. Histories differ.')
 const next=target.at(-1).snapshot
 for(const k in next)if(!(k in saved)&&k in f)fail('Untracked file would be overwritten.')
 for(const k in saved)delete f[k]
 Object.assign(f,next);g.index={...next}
 if(sub==='merge')g.branches[g.branch]=target.slice();else g.branch=name
 return sub==='merge'?'Fast-forward to '+target.at(-1).title:'Switched to '+name
 }}
 }
 if(mode==='Node.js'){
 if(line==='node app.js'&&read(path('app.js'))===initial['/lab/app.js'])return 'Hello from Cortex'
 const pkg=JSON.parse(read(path('package.json')))
 if(args==='run'&&c==='npm')return Object.entries(pkg.scripts).map(x=>x.join(' → ')).join('\n')
 if(line==='npm install'){put(path('node_modules'),null);put(path('node_modules/vite'),null);put(path('package-lock.json'),'{"vite":"5.0.0"}');return 'Practice dependency installed. This lock is a simplified record.'}
 if(line==='npm list')return f[path('node_modules/vite')]===null?'vite@5.0.0':'vite missing'
 if(c==='npm'&&subcommand(a,pkg.scripts)){if(f[path('node_modules/vite')]!==null)fail('Missing Vite. Run npm install first.');if(a[1]==='build'){put(path('dist'),null);put(path('dist/index.html'),'<main>Demo</main>')}return pkg.scripts[a[1]]+' · '+(a[1]==='dev'?'would start a local development server':'practice output in dist')}
 }
 if(mode==='Python'){
 if(line==='python -m venv .venv'){put(path('.venv'),null);return ''}
 if(line==='source .venv/bin/activate'&&f[path('.venv')]===null){s.venv=true;return ''}
 if(line==='deactivate'){s.venv=false;return ''}
 if(line==='pip install requests'){if(!s.venv)fail('For this exercise, create and activate .venv first.');if(!s.installed.length){s.installed.push('requests');put('/lab/.venv/requests',null)}return 'requests available in practice environment'}
 if(line==='pip list')return s.venv?s.installed.join('\n'):'No project environment active'
 if(line==='pip show requests'&&s.venv&&s.installed.length)return 'Name: requests\nLocation: /lab/.venv (simplified)'
 }
 if(mode==='SQLite'){
 const sql=line.toUpperCase()
 s.balances??=[80,40]
 if(sql==='SELECT 2 + 3;')return '5'
 if(sql==='SELECT * FROM BALANCES;')return (s.draft||s.balances).map((x,i)=>(i+1)+'|'+x).join('\n')
 if(sql==='BEGIN;'&&!s.draft){s.draft=s.balances.slice();return ''}
 const update=sql.match(/^UPDATE BALANCES SET AMOUNT = (\d{1,4}) WHERE ID = ([12]);$/)
 if(update&&s.draft){s.draft[Number(update[2])-1]=Number(update[1]);return ''}
 if(s.draft&&['COMMIT;','ROLLBACK;'].includes(sql)){if(sql==='COMMIT;')s.balances=s.draft;delete s.draft;return ''}
 fail('Try BEGIN; before changing the sample balances. Only the illustrated SQL forms are supported.')
 }
 if(mode==='Docker'){
 if(args==='image ls'&&c==='docker')return s.image?'hello-world':'No images'
 if(['docker run --rm hello-world','docker run hello-world'].includes(line)){s.image=true;if(!a.includes('--rm'))s.containers.push('hello-world · exited');return 'Hello from Docker!\nThe example process has exited.'}
 if(line==='docker container ls -a')return s.containers.join('\n')||'No retained containers'
 }
 if(mode==='WSL'){
 if(line==='wsl --list --verbose')return 'NAME     STATE     VERSION\nUbuntu   '+s.distro+'   2'
 if(line==='wsl --distribution Ubuntu --exec pwd'){s.distro='Running';return '/mnt/c/lab'}
 if(line==='wsl --status')return 'Default distribution: Ubuntu\nDefault version: 2'
 if(line==='wsl --shutdown'){s.distro='Stopped';return ''}
 }
 if(modes[mode][0]===line&&['Arch','Fedora','Ubuntu'].includes(mode))return mode+' package catalogue · '+a.at(-1)+' · '+(mode==='Ubuntu'?'directory tree viewer':'command shell')+' · read only'
 fail('Outside this simulation. Choose a suggestion below or search the command reference.')
}
function subcommand(a,scripts){return a.length===2&&a[0]==='run'&&Object.hasOwn(scripts,a[1])}
export function execute(state,line,mode){
 const draft=structuredClone(state)
 try{if(line.length>240||Object.keys(draft.files).length>100)fail('Practice limit reached. Reset the lab.')
 const out=run(draft,line.trim(),mode)
 return {state:draft,out,ok:true}
 }catch(e){return {state,out:e.message,ok:false}}
}
