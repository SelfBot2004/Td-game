const fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const nodes={},noop=()=>{},ctx=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>nodes[id]??={close:noop,showModal:noop,getContext:()=>ctx},createElement:()=>({getContext:()=>ctx})},window={},localStorage={},requestAnimationFrame=noop;
eval(script+';('+checks.toString()+')()');
function checks(){
 assert.equal(commanderId('surveyor'),'marshal');assert.equal(commanderId('__proto__'),'marshal');
 data.xp=45*11*11;data.commander='surveyor';start(0);
 const [x,y]=maps[0][1][0];preview({x,y},0);build(0);
 assert.equal(G.commander,'surveyor');assert(range(G.hero)>guns[0][2]);launch();rally();assert.equal(G.rallyUntil-G.time,12);
 data.commander='vanguard';checkpoint();resumeBattle();assert.equal(G.commander,'surveyor');assert.equal(battleCommander().rate,1.33);
 start(0,'challenge');assert.equal(G.commander,'vanguard');assert.equal(damageFactor({k:1},'frost'),1.2);assert.equal(damageFactor({k:2},'pierce'),1.25);
 const enemy={k:2,hp:100,shield:20};assert.equal(hurt(enemy,40,'pierce'),30);assert.equal(enemy.shield,0);
 start(0);assert.equal(damageFactor({k:1},'frost'),1);
 data.gear=[{id:11,s:0,q:1,w:0,roll:10,rank:0},{id:12,s:0,q:2,w:1,roll:20,rank:0}];data.wear=[11,null,null];
 beginCampaignPilot(0);assert(G.campaignPilot&&G.pilot);assert.equal(data.wear[0],12);assert.equal(G.i,0);
 finish(true);const previous=G;campaignPilotTick(100);campaignPilotTick(7000);assert.equal(G,previous);
 document.hidden=true;campaignPilotTick(7300);assert.equal(G,previous);
 document.hidden=false;campaignPilotTick(7500);campaignPilotTick(14501);assert.equal(G.i,1);assert(G.pilot);
 finish(true);stopCampaignPilot();campaignPilotTick(20000);assert.equal(G.i,1);
 bestiary();assert.equal((app.innerHTML.match(/<svg/g)||[]).length,8);
 bestiary(1);assert(app.innerHTML.includes('90 damage'));
 console.log('Commander and Rally, checkpoint pinning, Hardcore counters, campaign Autopilot and field guide passed');
}
