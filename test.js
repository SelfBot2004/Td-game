const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
eval(script+';\n('+test.toString()+')()');
function test(){
 let seed=Number(process.argv[2]||1); Math.random=()=> (seed=seed*16807%2147483647)/2147483647;
 function fight(){
  launch();let limit=6000;
  while(G.active&&!G.over&&limit-->0){if(G.cd<=0&&G.mobs.length>=8){let m=G.mobs[3];G.aim=true;tap({target:{getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},clientX:m.x,clientY:m.y})}step(1/60)}
  assert(limit>0);
 }
 start(0);launch();assert(!G.active);
 const press=p=>tap({target:{getBoundingClientRect:()=>({width:800,height:260,left:0,top:40})},clientX:400+(p.x-550)*260/510,clientY:170+(p.y-255)*260/510});
 press(G.pads[0]);assert.equal(G.hero,G.pads[0]);
 press(G.pads[1]);build(1);assert.equal(G.cash,255);
 press(G.pads[1]);upgrade();assert.equal(G.pads[1].l,2);
 press(G.pads[1]);sell();assert.equal(G.pads[1].k,-1);
 pauseGame();assert(G.paused);G.paused=false;modal.close();
 while(!G.over)fight();
 assert(G.hp<=0);
 start(0);assert.equal(G.hp,20);
 let losses=[],min=20;
 for(let i=0;i<40;i++){
  while(points()&&data.skill[1]<20)data.skill[1]++;
  start(i);assert.equal(G.i,i);
  let coverage=p=>G.road.reduce((s,r)=>{for(let j=0;j<r.end-r.start;j+=15)s+=+(Math.hypot(p.x-r.x-j*r.dx,p.y-r.y-j*r.dy)<170);return s},0);
  let pads=[...G.pads].sort((p,q)=>coverage(q)-coverage(p));
  let queue=[0,2,5,4,3,2,5,1];
  while(!G.over){
   while(queue.length&&pads.length&&G.cash>=guns[queue[0]][1]){
    G.selected=pads.shift();build(queue.shift())
   }
   if(!queue.length||!pads.length)for(let p of G.pads)if(p.k>0&&p.l<3&&G.cash>=cost(p)){G.selected=p;upgrade(p.l===2?1:0)}
   fight();draw()
  }
  if(G.hp<=0){losses.push([i,G.wave]);data.stars[i]=1}
  else {assert.equal(G.drops.length,2);if(i%4===3)assert.equal(G.drops[1].q,3);min=Math.min(min,G.hp)}
  for(let g of G.drops)if(bonus(g)>stat(g.s))change(g.id,0)
 }
 let spare=data.gear.find(g=>!data.wear.includes(g.id));
 change(spare.id,1);assert.equal(spare.rank,1);
 change(spare.id,2);assert(!data.gear.includes(spare));
 assert.equal(JSON.parse(localStorage.riftwatch1).gear.length,79);
 console.log({losses,min,level:level(),items:data.gear.length});assert.equal(losses.length,0)
}
