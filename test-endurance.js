const fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context},createElement:()=>({getContext:()=>context})},localStorage={},performance={now:()=>0},window={},requestAnimationFrame=noop;
eval(script+';\n('+endurance.toString()+')(assert)');
function endurance(assert){
 const snapshot=()=>JSON.stringify(data);
 const stats={frames:0,wallSeconds:1800,battles:0,maxMobs:0,maxFX:0,maxEvents:0,maxFrames:0,maxUnits:0,maxCheckpointBytes:0};
 let seed=9385;Math.random=()=> (seed=seed*16807%2147483647)/2147483647;
 data.fpsLimit=1;data.sound=false;
 const boot=()=>{start(0,'endless');G.pilot=true;G.auto=true;G.delay=0;G.speed=1;stats.battles++};
 boot();last=performance.now();let wave=0;
 for(let f=1,t=last;f<=108000;f++){
  if(G.over)boot();
  frame(t+f*1000/60);stats.frames++;wave=Math.max(wave,G.wave);
  stats.maxMobs=Math.max(stats.maxMobs,G.mobs.length);
  stats.maxFX=Math.max(stats.maxFX,G.fx.length);
  stats.maxEvents=Math.max(stats.maxEvents,diag.events.length);
  stats.maxFrames=Math.max(stats.maxFrames,diag.frames.length);
  stats.maxUnits=Math.max(stats.maxUnits,G.units.length);
  if(f%120===0){
   assert(Number.isFinite(G.time)&&Number.isFinite(G.cash)&&G.cash>=0);
   assert(G.mobs.every(m=>Number.isFinite(m.hp)&&Number.isFinite(m.d)));
   stats.maxCheckpointBytes=Math.max(stats.maxCheckpointBytes,JSON.stringify(data.checkpoint??null).length);
  }
 }
 assert(wave>=6,'pilot must reach boss wave');
 assert.equal(stats.maxFrames,18000);assert(stats.maxEvents<=1000);assert(stats.maxUnits<=24);
 assert(stats.maxMobs<1000&&stats.maxFX<5000&&stats.maxCheckpointBytes<1000000);
 beginBenchmark();const baseline=benchBackup,persisted=localStorage.riftwatch1;
 assert(typeof baseline==='string'&&diag.benchmark.status==='running');
 const startAt=benchStart;
 for(let f=1;f<=18001;f++){
  frame(startAt+f*1000/60);
  if(benchBackup){assert.equal(localStorage.riftwatch1,persisted);assert(benchResults.length<181)}
 }
 assert(!benchBackup&&diag.benchmark.status==='complete');
 assert.equal(snapshot(),baseline);assert.equal(localStorage.riftwatch1,baseline);
 console.log({...stats,wave,benchmarkSectors:diag.benchmark.sectors.length,benchmarkSeconds:diag.benchmark.durationSeconds});
}
