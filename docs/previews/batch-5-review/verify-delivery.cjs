const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
const root=process.argv[2],docs=path.join(root,'docs/previews/batch-5-review');
const read=f=>JSON.parse(fs.readFileSync(path.join(docs,f),'utf8').replace(/^\uFEFF/,''));
const manifest=read('manifest.json'),qa=read('qa.json'),scope=read('scope.json'),expected=[...scope.core,...scope.minor,...scope.p1,...scope.newNpcs];
const errors=[];function check(v,m){if(!v)errors.push(m)}
check(manifest.length===77&&qa.length===77,'77 count');check(new Set(expected).size===77,'scope unique');
let bytes=0,frames=0;
for(const m of manifest){check(expected.includes(m.id),'out of scope '+m.id);const f=path.join(root,'public/assets',m.file),buf=fs.readFileSync(f),hash=crypto.createHash('sha256').update(buf).digest('hex'),q=qa.find(q=>q.id===m.id);bytes+=buf.length;frames+=m.frames;
check(hash===m.sha256&&hash===q.sha256,'hash '+m.id);check(buf.readUInt32BE(16)===m.size[0]&&buf.readUInt32BE(20)===m.size[1],'png size '+m.id);check(q.status==='mechanical-pass'&&!q.problems.length,'qa '+m.id);check(q.alphaUnder40===0,'alpha '+m.id);
check(fs.existsSync(path.join(docs,m.id.startsWith('npc_')?'frames':'../batch-4-review/compare',m.id+'.png')),'compare '+m.id);
if(m.actions.length||m.id.startsWith('fx_'))check(fs.existsSync(path.join(docs,m.id.startsWith('npc_')?'frames':'../batch-4-review/frames',m.id+'.png')),'frames '+m.id);
for(const a of m.actions){check(a.offset+4*a.framesPerDirection<=m.frames,'action range '+m.id);check(m.directions.join('')==='SENW','directions '+m.id)}
check(m.size[0]/m.cell[0]*m.size[1]/m.cell[1]===m.frames,'frame count '+m.id);
}
const html=fs.readFileSync(path.join(docs,'index.html'),'utf8');for(const match of html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)){if(match[0].includes('application/json'))check(JSON.parse(match[1]).length===77,'embedded manifest');else new vm.Script(match[1]);}
const ratios=read('size-baseline.json');check(ratios.length===472,'size records');check(ratios.every(r=>r.bottomRange[0]===216&&r.bottomRange[1]===216),'anchors');
check(fs.existsSync(path.join(root,'docs/previews/batch-5.png')),'batch contact');
const result={assets:manifest.length,frames,assetBytes:bytes,assetMiB:+(bytes/1048576).toFixed(2),newNpcs:scope.newNpcs.length,core:scope.core.length,minor:scope.minor.length,p1:scope.p1.length,actionDirectionRecords:ratios.length,failures:errors};
fs.writeFileSync(path.join(docs,'verification.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));if(errors.length)process.exit(1);
