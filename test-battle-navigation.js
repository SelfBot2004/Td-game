const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
eval(script+';\n('+test.toString()+')()');
function test(){
 const old={i:0,mode:'campaign',state:{wave:6,units:[{k:0,x:3,y:4}]}};
 data.checkpoint=old;save();
 home();mission(0);assert.equal(data.checkpoint,old);assert.equal(G,null);
 assert(!requestBattle(0,'endless'));assert.equal(data.checkpoint,old);
 cancelBattleRequest();assert.equal(data.checkpoint,old);assert.equal(G,null);
 assert(!requestBattle(0,'endless'));assert(confirmBattleRequest());
 assert.equal(data.checkpoint,undefined);assert.equal(G.mode,'endless');
 G.hero={k:0,x:3,y:4};G.units=[G.hero];G.wave=3;
 navigateBack();assert(G.paused);assert.equal(data.checkpoint.state.wave,3);
 navigateBack();assert(!G.paused);assert.equal(G.wave,3);
 home();assert.equal(G,null);assert.equal(data.checkpoint.state.wave,3);
 const suspended=JSON.stringify(data.checkpoint);
 beginBenchmark();assert(benchBackup);assert.match(elements.app.innerHTML,/Stop benchmark/);
 assert(!requestBattle(0,'campaign'));navigateBack();assert.equal(diag.benchmark.status,'cancelled');
 assert.equal(JSON.stringify(data.checkpoint),suspended);closeDiagnostics();
 resumeBattle();assert.equal(G.wave,3);assert(G.hero);
 const events=diag.events.length;
 home();launch();assert.equal(diag.events.length,events);
 start(0);G.hero={k:0,x:300,y:120};G.units=[G.hero];G.wave=5;
 G.paused=true;launch();G.paused=false;launch();launch();
 assert.deepEqual(diag.events.slice(events).filter(x=>x.type==='launch').map(x=>x.detail.wave),[6]);
 pauseGame();diagnostics();assert(G.paused);closeDiagnostics();assert(G.paused);
 assert.match(elements.modal.innerHTML,/Save & main menu/);
 diagnostics();navigateBack();assert(G.paused);navigateBack();assert(!G.paused);
 home();diagnostics();navigateBack();assert.equal(G,null);assert(!diagnosticsOpen);
 const click=(menu,label)=>{
  for(const [,fn,name] of menu.innerHTML.matchAll(/<button[^>]*onclick="([^"]+)"[^>]*>([^<]+)<\/button>/g)){
   if(name===label){eval(fn);return}
  }
  assert.fail('Missing button: '+label)
 };
 start(0);G.hero={x:200,y:100,k:0,l:1,wait:0};G.units=[G.hero];launch();G.cash=197;
 pauseGame();click(elements.modal,'Save & main menu');
 assert.equal(G,null);assert.equal(data.checkpoint.state.cash,197);assert.match(elements.app.innerHTML,/Resume suspended battle/);
 click(elements.app,'Resume suspended battle');assert.equal(G.cash,197);assert.equal(G.wave,1);assert(G.active);
 home();worldSelect();sector(0);mission(0);navigateBack();assert.match(elements.app.innerHTML,/levelGrid/);
 navigateBack();assert.match(elements.app.innerHTML,/Choose your world/);
 navigateBack();assert.match(elements.app.innerHTML,/PLAY CAMPAIGN/);
 modes();mastery();navigateBack();assert.match(elements.app.innerHTML,/Game modes/);
 help();click(elements.app,'Deploy to sector 1');assert(pendingBattle);assert.equal(G,null);
 cancelBattleRequest();assert.equal(data.checkpoint.state.cash,197);
 resumeBattle();pauseGame();assert(!requestBattle(0,'endless'));const before=data.checkpoint;
 document.hidden=true;document.onvisibilitychange();document.hidden=false;document.onvisibilitychange();
 assert.notEqual(data.checkpoint,before);assert(confirmBattleRequest());assert.equal(G.mode,'endless');
 start(0,'campaign',false,true);G.wave=12;finish(true);
 click(elements.modal,'Next sector');assert(G.campaignPilot&&G.pilot);assert.equal(G.i,1);
 start(0,'campaign',false,true);G.wave=12;finish(true);
 stopCampaignPilot();click(elements.modal,'Next sector');assert(!G.campaignPilot&&!G.pilot);
 start(0,'campaign',false,true);G.wave=12;finish(true);campaignPilotTick(1000);
 document.hidden=true;document.onvisibilitychange();document.hidden=false;
 campaignPilotTick(12000);assert.equal(G.i,0);
 campaignPilotTick(19001);assert.equal(G.i,1);assert(G.campaignPilot);
 console.log('Battle navigation: suspend, preserve, cancel, confirm, back, benchmark and resume passed');
}
