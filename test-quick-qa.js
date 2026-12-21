const fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},screenCalls=[],noop=()=>{};
let current=0,failCanvas=false,writes=0;
const context=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>{if(failCanvas){failCanvas=false;throw Error('test canvas initialization')}return context}},createElement:()=>({getContext:()=>context})},window={},requestAnimationFrame=noop,performance={now:()=>current};
const localStorage=new Proxy({},{set(o,k,v){writes++;o[k]=v;return true}});
const RiftAndroid={keepQAScreenOn:on=>screenCalls.push(on),device:()=>'{"model":"TEST"}'};
eval(script+';\n('+test.toString()+')()');
function test(){
 let seed=42;Math.random=()=> (seed=seed*16807%2147483647)/2147483647;
 start(0);G.units=[{x:180,y:110,k:0,l:1,wait:0}];G.hero=G.units[0];G.cash=231;
 launch();G.time=5;data.xp=300;data.quality=1;data.fpsLimit=30;checkpoint();home();
 const baseline=localStorage.riftwatch1,profile=JSON.stringify(data),startWrites=writes;
 assert.match(elements.app.innerHTML,/onclick="beginQuickQA\(\)"[^>]*>Run quick QA/);
 const untouched=()=>{assert.equal(JSON.stringify(data),profile);assert.equal(localStorage.riftwatch1,baseline);assert.equal(writes,startWrites)};
 beginQuickQA();assert.equal(diag.benchmark.kind,'quick');assert.equal(data.xp,0);assert.equal(data.fpsLimit,30);
 assert(G.pilot);assert.equal(G.i,0);assert.equal(screenCalls.at(-1),true);
 for(let f=1;benchBackup&&f<13000;f++){current=f*1000/60;frame(current)}
 assert.equal(screenCalls.at(-1),false);assert.equal(benchBackup,null);untouched();
 const report=JSON.parse(diagReport()).benchmark;
 assert.equal(report.status,'complete');assert.equal(report.sectors.length,3);
 assert.deepEqual(report.sectors.map(s=>s.sector),[1,15,40]);
 assert(report.sectors.every(s=>s.gameplay.wavesStarted>0&&s.gameplay.spawned>0&&s.callbacks.samples>0&&s.renderedFrames>0));
 assert(report.sectors.every(s=>s.gameplay.defeated+s.gameplay.leaked<=s.gameplay.spawned+s.gameplay.splitChildren));
 assert(report.sectors.every(s=>s.endState==='cleared'||s.endState==='reactor_lost'||s.endState==='time_limit'));
 assert(report.sectors.some(s=>s.endState==='cleared'&&s.gameplay.wavesCleared===12));
 assert.equal(report.config.frameLimit,30);assert.equal(report.config.canvas.width,1100);
 console.log('Quick QA',report.status,report.verdict,report.durationSeconds,report.sectors.map(s=>[s.sector,s.endState,s.waveReached,s.hp]));
 closeDiagnostics();beginQuickQA();navigateBack();assert.equal(diag.benchmark.status,'cancelled');assert.equal(diag.benchmark.sectors[0].endState,'cancelled');untouched();
 closeDiagnostics();beginQuickQA();document.hidden=true;document.onvisibilitychange();document.hidden=false;assert.equal(diag.benchmark.status,'interrupted_hidden');assert.equal(diag.benchmark.sectors[0].endState,'interrupted_hidden');untouched();
 closeDiagnostics();failCanvas=true;beginQuickQA();assert.equal(benchBackup,null);assert.equal(diag.benchmark.status,'error');assert.match(diag.errors[0],/canvas initialization/);assert.equal(screenCalls.at(-1),false);untouched();
 console.log('Quick QA: one-tap progression, reporting, abort, and byte-identical save restoration passed');
}
