const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const html = fs.readFileSync('index.html','utf8');
const script = html.slice(html.indexOf('async function copyDiagnostics()'), html.indexOf('function diagnostics()'));
async function run(opts, expected){
 const report = '{"version":"test"}', status = {}, events = [];
 const text = {focus(){events.push('focus')},select(){events.push('select')},setSelectionRange(a,b){assert.equal(b,report.length)}};
 const ctx={diagReport:()=>report,$:id=>id==='diagText'?text:status,
   document:opts.exec===undefined?{}:{execCommand(command){assert.equal(command,'copy');events.push('fallback');return opts.exec}},
   navigator:opts.web?{clipboard:{async writeText(v){assert.equal(v,report);events.push('web');if(opts.web==='reject')throw Error('blocked')}}}:{},
 };
 if(opts.android)ctx.RiftAndroid={copy(v){assert.equal(v,report);events.push('android');if(opts.android==='reject')throw Error('blocked')}};
 const actual=await vm.runInNewContext(script+'\ncopyDiagnostics()',ctx);
 assert.equal(actual,expected);assert.equal(text.value,report);assert(status.textContent);
 if(expected==='manual'||expected==='selection')assert(events.includes('select'));
 if(expected==='manual')assert.match(status.textContent,/unavailable/);
 if(expected==='android')assert.deepEqual(events,['android']);
}
(async()=>{
 await run({android:true,web:'ok'},'android');
 await run({web:'ok'},'clipboard');
 await run({android:'reject',web:'reject',exec:true},'selection');
 await run({web:'reject',exec:false},'manual');
 await run({},'manual');
 console.log('Diagnostics copy pathways: 5 passed');
})().catch(e=>{console.error(e);process.exitCode=1});
