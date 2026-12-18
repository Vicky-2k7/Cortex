import {lessons,domains,catalogue,byId,playground} from '../dist/data.js'
import {makeModel} from '../dist/engine.js'
import {paths} from '../dist/paths.js'
import {writeFileSync} from 'node:fs'
const baseline=process.argv.includes('--baseline')
const notes=baseline?{}:(await import('../dist/guide.js')).notes
const filename=baseline?'BASELINE':'TRACKER'
const rows=catalogue.map(t=>{
const l=byId[t.id]
return [t.domain,t.topic,...(!l?Array(7).fill('Missing'):[notes[l.id]?'Authored':'Partial',notes[l.id]?'Authored':'Partial','Partial','Partial','Authored',l.model==='flow'?'Shared scene':'Model','Partial'] ),l?'Structure checked':'Pending']
})
writeFileSync(filename+'.md','# '+filename+'\n\nAuthored indicates material present, not independent accuracy certification. Partial includes guided illustrations without full causal simulation. Missing means an unpublished catalogue entry. Category and topic are the two catalogue tiers.\n\n|Category|Module|Basics|Purpose|Working|Components|Applications|Visualization|Simulation|Verification|\n|---|---|---|---|---|---|---|---|---|---|\n'+rows.map(x=>'|'+x.join('|')+'|').join('\n'))
if(baseline)writeFileSync('inventory.json',JSON.stringify({domains,playground,navigation:['Explorer','Universe','Catalogue','Progress','command search','voice','breadcrumbs'],features:['orbital projection','solid/glass/x-ray/section','timeline','three depths','speech','quiz','local progress'],experiments:['boot faults','binary','AND','API failure','linear neuron','softmax','toy XOR','firewall'],lessons:lessons.map(l=>({...l,path:paths[l.id]||l.steps,geometry:makeModel(l).parts.map(p=>[p.name,p.id,p.shapes.length])}))},null,1))
console.log(lessons.map(x=>x.id).join(' '))
