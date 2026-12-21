const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const noop=()=>{},canvas=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop}),storage={};
function boot(){
 const elements={},card={dataset:{gun:'1'}};
 const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>canvas,querySelectorAll:()=>id==='bar'?[card]:[]},createElement:()=>({getContext:()=>canvas})};
 const ctx=vm.createContext({document,window:{},localStorage:storage,requestAnimationFrame:noop,performance:{now:()=>10}});
 const run=s=>vm.runInContext(s,ctx);
 run(src);return {run,elements,card}
}
let {run,card}=boot();
run('start(0);const [a,b]=maps[0][1];preview({x:a[0],y:a[1]},0);build(0)');
card.onclick({detail:1});assert.equal(run('G.pick'),null);
card.onclick({detail:0});assert.equal(run('G.pick'),1);
run('clearPick();G.wave=5;const old=roll(0,false);G.drops.push(old);launch();');
const waveStart=run('JSON.stringify({cash:G.cash,hp:G.hp,time:G.time,xp:data.xp,count:G.count,units:G.units})');
run('const provisional=roll(0,false);G.drops.push(provisional);data.xp+=40;creditKill(G.hero);G.hp=7;G.cash=125;G.time=18;pauseGame();home()');
const save=storage.riftwatch1;
assert.equal(JSON.parse(save).checkpoint.restart.wave,6);
({run}=boot());
run('data.quality=1;save();resumeBattle();pauseGame()');assert(run('canRestartWave()'),'graphics-only changes cannot invalidate restart');
run('restartWave()');
assert.equal(run('JSON.stringify({cash:G.cash,hp:G.hp,time:G.time,xp:data.xp,count:G.count,units:G.units})'),waveStart);
assert.equal(run('G.wave'),6);assert.equal(run('data.gear.length'),1);assert.equal(run('G.drops.length'),1);assert.equal(run('data.uid'),2);
assert.equal(run('G.mobs.length'),0);assert.equal(run('G.active'),true);
assert.equal(JSON.parse(storage.riftwatch1).checkpoint.state.wave,6);
storage.riftwatch1=save;({run}=boot());
run('const item=data.gear[0];change(item.id,0);resumeBattle();pauseGame()');
assert.equal(run('canRestartWave()'),false);
assert.match(run('modal.innerHTML'),/gear or progress changed/);
const keep=run('JSON.stringify({hp:G.hp,cash:G.cash,gear:data.gear,wear:data.wear,uid:data.uid})');
run('restartWave()');assert.equal(run('JSON.stringify({hp:G.hp,cash:G.cash,gear:data.gear,wear:data.wear,uid:data.uid})'),keep);
run('home()');({run}=boot());run('resumeBattle();pauseGame()');assert.equal(run('canRestartWave()'),false);
const malformed=JSON.parse(save);malformed.checkpoint.restart.state='not-json';storage.riftwatch1=JSON.stringify(malformed);({run}=boot());
run('resumeBattle();pauseGame()');assert.equal(run('G.hp'),7);assert.equal(run('canRestartWave()'),false);
delete malformed.checkpoint.restart;storage.riftwatch1=JSON.stringify(malformed);({run}=boot());
run('resumeBattle();pauseGame()');assert.equal(run('G.hp'),7);assert.equal(run('canRestartWave()'),false);
console.log('Restart: verified across a fresh runtime; prior loot/IDs, gear guard, legacy/corrupt restart and assistive tower selection pass');
