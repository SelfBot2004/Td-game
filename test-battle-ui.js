const fs=require('fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const nodes={},noop=()=>{},ctx=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>nodes[id]??={dataset:{},showModal:noop,close:noop,getContext:()=>ctx},createElement:()=>({getContext:()=>ctx})},localStorage={},window={},requestAnimationFrame=noop;
eval(code+';('+test.toString()+')()');
function test(){
 settingsMenu(1);assert(app.innerHTML.includes('Touch layout')&&!app.innerHTML.includes('Frame limit'));
 setAccess('confirmPlacement',true);assert(app.innerHTML.includes('Touch layout'));assert.equal(JSON.parse(localStorage.riftwatch1).confirmPlacement,true);
 settingsMenu(0);assert(app.innerHTML.includes('Frame limit')&&!app.innerHTML.includes('Impact feedback'));
 settingsMenu(3);assert(app.innerHTML.includes('Import save')&&!app.innerHTML.includes('Frame limit'));
 start(0);const [a,b]=maps[0][1];preview({x:a[0],y:a[1]},0);build(0);
 preview({x:b[0],y:b[1]},7);G.cash=999;build(7);
 const venom=G.units[1];G.mobs=[{k:0,hp:2,x:500,y:200,poisonOwner:venom}];checkpoint();
 assert(!data.checkpoint.state.mobs[0].poisonOwner);
 const saved=data.checkpoint;resumeBattle();assert(G.mobs[0].poisonOwner===G.units[1]);
 G.units[1].x+=8;assert.notEqual(saved.state.units[1].x,G.units[1].x);
 G.mobs=[];G.auto=true;G.wave=1;G.delay=2;
 const prev=G.wave;wavePreview();assert(G.paused);assert(modal.innerHTML.includes('Enemy forecast'));autoAdvance(10);assert.equal(G.wave,prev);
 navigateBack();assert(!G.paused);assert.equal(G.delay,2);
 wavePreview();closeWaveIntel(true);assert(G.active);assert.equal(G.wave,prev+1);
 togglePilot(nodes.modePilot);assert.equal(nodes.modePilot.textContent,'Autopilot: On');assert.equal(nodes.modeAuto.textContent,'Auto waves: Off');
 toggleAuto(nodes.modeAuto);assert.equal(G.pilot,false);assert.equal(nodes.modePilot.textContent,'Autopilot: Off');assert.equal(nodes.modeAuto.textContent,'Auto waves: On');
 console.log('Tabbed settings, checkpoint identity, tactical forecast, Back behavior and battle control labels passed');
}
