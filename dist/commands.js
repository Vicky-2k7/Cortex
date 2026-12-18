import {entries as win} from './windows.js'
import {entries as nix} from './linux.js'
import {entries as packs} from './packages.js'
import {entries as tools} from './tools.js'
import {entries as git} from './gitbook.js'
export {rights} from './rights.js'
export const commands=[...win,...nix,...git,...packs,...tools].map((r,id)=>{
 const os=win.includes(r)||r.tool==='Windows packages'||/^py |Scripts/.test(r.example)?'Windows':r.tool==='Homebrew'?'macOS / Linux':nix.includes(r)?'Linux':'Project tools'
 return {...r,os,id,name:r.name||r.example,search:[r.name,r.example,r.why,r.tool,r.category,r.how].join(' ').toLowerCase()}
})
export const search=(q,filters={})=>commands.filter(r=>Object.keys(filters).every(k=>!filters[k]||r[k]===filters[k])&&q.toLowerCase().trim().split(/\s+/).every(w=>r.search.includes(w))).sort((a,b)=>Number(b.example.toLowerCase().startsWith(q.toLowerCase()))-Number(a.example.toLowerCase().startsWith(q.toLowerCase()))||a.example.localeCompare(b.example))
export const compare=[
['List files','dir','Get-ChildItem','ls','Use dir /a, Get-ChildItem -Force or ls -a to include hidden items. Access restrictions still apply.'],
['Current folder','cd','Get-Location','pwd','Bash cd alone usually takes you home. In CMD it prints your current folder.'],
['Copy a file','copy','Copy-Item','cp','Supply a source and destination. Folder copies require other options. PowerShell -WhatIf can preview.'],
['Move','move','Move-Item','mv','Check whether the destination exists. Moving to another disk may require copying then removing.'],
['Delete a file','del','Remove-Item','rm','These can bypass the recycle bin. Try only in the virtual lab.'],
['Read text','type','Get-Content','cat','Get-Content typically sends a sequence of lines. cat writes bytes. Encoding affects what you see.'],
['Clear display','cls','Clear-Host','clear','Clearing the view does not delete files or necessarily erase command history.'],
['Running processes','tasklist','Get-Process','ps','Bash ps by default shows a limited selection. PowerShell objects have named properties.'],
['Find a program','where','Get-Command','which','where also looks in the current directory. which may miss shell shortcuts. In Bash try type or command -v.'],
['Make a folder','mkdir','New-Item -ItemType Directory','mkdir','Specify a path. Bash mkdir -p also creates missing parent folders.'],
['Search text','findstr','Select-String','grep','Pattern rules and case sensitivity differ. Select-String can return match objects.'],
['Show a setting','echo %PATH%','$env:Path','printenv PATH','The search order matters. Use semicolons between Windows entries and colons on Linux.']]
