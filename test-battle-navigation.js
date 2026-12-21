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
 const suspended=data.checkpoint;benchBackup='{}';
 assert(!requestBattle(0,'campaign'));navigateBack();assert.equal(data.checkpoint,suspended);
 benchBackup=null;resumeBattle();assert.equal(G.wave,3);assert(G.hero);
 console.log('Battle navigation: suspend, preserve, cancel, confirm, back, benchmark and resume passed');
}
