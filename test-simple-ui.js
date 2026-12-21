const fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const noop=()=>{},elements={},context=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})};
const localStorage={},window={},requestAnimationFrame=noop;
eval(script+';\n('+test.toString()+')()');
function test(){
 const touch=(x,y)=>({target:$('play'),pointerType:'touch',clientX:x,clientY:y,preventDefault:noop,pointerId:1,isPrimary:true,button:0});
 assert.match(elements.app.innerHTML,/PLAY CAMPAIGN/);
 const choose=[...elements.app.innerHTML.matchAll(/onclick="([^"]+)"[^>]*>PLAY CAMPAIGN/g)][0];
 assert(choose);eval(choose[1]);assert.match(elements.app.innerHTML,/Play level/);requestBattle(0);
 assert.match(elements.bar.innerHTML,/Place your free Commander/);
 const sites=maps[G.i][1].map(([x,y])=>({x,y}));
 const q=sites.find(q=>!blocked(q));
 tap(touch(q.x,q.y));assert.equal(G.draft.k,0);assert(!G.hero);build(0);assert(G.hero);
 assert.match(elements.bar.innerHTML,/Start wave 1/);
 assert(elements.bar.innerHTML.indexOf('Start wave 1')<elements.bar.innerHTML.indexOf('data-gun'));
 const s=sites.find(q=>!blocked(q)), card=touch(200,550);
 beginPlacement(card,1);endPlacement(card);assert.equal(G.pick,1);
 tap(touch(s.x,s.y));assert.equal(G.draft.k,1);build(1);assert.equal(G.units.length,2);
 tap(touch(s.x,s.y));assert.match(elements.bar.innerHTML,/Damage/);assert.match(elements.bar.innerHTML,/Fire rate/);
 const cash=G.cash;assert.match(elements.bar.innerHTML,/All tiers/);assert.equal(G.cash,cash);
 home();settingsMenu(3);for(const heading of ['Test the game','Back up your progress','Learn to play'])assert(elements.app.innerHTML.includes(heading));
 diag.benchmark={kind:'quick',status:'complete',sectors:[{sector:15,waveReached:8,hp:0,endState:'reactor_lost'},{sector:40,waveReached:11,hp:20,endState:'time_limit'}]};
 diagnostics();assert.match(elements.modal.innerHTML,/Level 15<\/b> · Reactor lost/);assert.match(elements.modal.innerHTML,/Level 40<\/b> · Time limit reached/);
 assert.match(elements.modal.innerHTML,/<details id="diagRaw"><summary>Technical details/);
 assert.equal(JSON.parse(elements.diagText.value).benchmark.sectors.length,2);
 console.log('Simplified title, first placement, wave controls, upgrades, settings and report passed');
}
