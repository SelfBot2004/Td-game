const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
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
 const drag=(p,k)=>{const e={pointerId:1,button:0,isPrimary:true,pointerType:'mouse',clientX:p.x,clientY:p.y,preventDefault:noop};beginPlacement(e,k);movePlacement(e);endPlacement(e)};
 const site=([x,y])=>({x,y});
 const [a,b]=maps[0][1].map(site);
 drag({x:0,y:255},0);assert(!G.hero);
 drag(a,0);assert.equal(G.hero,G.units[0]);
 press(a);relocate();press(b);build(0);assert(dist(G.hero,b)<1);
 drag(a,1);assert.equal(G.cash,255);
 press(a);upgrade();assert.equal(G.units[1].l,2);
 press(a);sell();assert.equal(G.units.length,1);assert.equal(G.cash,340);
 const autoButton={};toggleAuto(autoButton);G.wave=5;autoAdvance(8);assert(!G.active);
 G.wave=1;G.delay=.1;const remaining=autoAdvance(.12);assert(G.active);assert.equal(G.wave,2);
 assert(Math.abs(remaining*4-.08)<1e-9,'combat gets only the real time left after countdown');
 start(0);drag(a,0);G.cash=1000;drag(b,1);const units=G.units.length,rank=G.units[1].l;
 const realBlocked=blocked;
 try{blocked=()=> 'Full';G.pilot=true;pilotTick(1);assert.equal(G.units.length,units);assert.equal(G.units[1].l,rank+1);}
 finally{blocked=realBlocked}
 start(0);drag(a,0);
 pauseGame();assert(G.paused);G.paused=false;modal.close();
 while(!G.over)fight();
 assert(G.hp<=0);
 start(0);assert.equal(G.hp,20);
 for(let k=1;k<=5;k++)for(let main=0;main<3;main++){
  start(0);G.cash=5000;drag(a,0);drag(b,k);
  const p=G.units[1];G.selected=p;
  const second=(main+1)%3,third=(main+2)%3;
  for(let j=0;j<4;j++)upgrade(main);
  upgrade(second);upgrade(second);
  const cash=G.cash;
  upgrade(main);upgrade(second);upgrade(third);
  assert.equal(p.ranks[main],4);assert.equal(p.ranks[second],2);assert.equal(p.ranks[third],0);
  assert.equal(G.cash,cash);assert.equal(refund(p)+cash,5000);
  G.mobs=[80,50,15,30].map((x,i)=>({x:p.x+x,y:p.y,k:i,hp:i===1?400:200,max:400,slow:0,d:100-i*10}));
  for(let j=0;j<4;j++){assert.equal(findTarget(p),G.mobs[j]);switchTarget()}
  assert.equal(findTarget(p),G.mobs[3]);switchTarget();G.mobs[3].k=4;assert.equal(findTarget(p),G.mobs[3]);switchTarget();shoot(p,G.mobs[0]);assert(p.damage>0);assert(Number.isFinite(p.wait));sell();assert.equal(G.cash,5000)
 }
 start(0,'endless');drag(a,0);launch();step(1/60);checkpoint();const saved=JSON.parse(localStorage.riftwatch1).checkpoint;assert(saved.state.active);resumeBattle();assert(G.active);assert.equal(G.wave,saved.state.wave);assert.equal(G.count,saved.state.count);assert.equal(G.hero,G.units[0]);start(0,'challenge');assert.equal(G.hp,10);
 let losses=[],min=20;
 for(let i=0;i<40;i++){
  while(points()&&data.skill[1]<20)data.skill[1]++;
  start(i);assert.equal(G.i,i);
  assert(G.length>2000&&Math.abs(G.length-maps[i][3])<1);
  assert(maps[i][4].length>1);
  for(let [x,y,,w] of maps[i][4])for(let r of G.road){
   const dx=x-r.x,dy=y-r.y,t=Math.max(0,Math.min(r.end-r.start,dx*r.dx+dy*r.dy));
   assert(Math.hypot(dx-t*r.dx,dy-t*r.dy)>39+w*.46)
  }
  // Exercise arbitrary off-grid placements independently of the compiler's test sites.
  const free=[];
  for(let x=43.5;x<1062;x+=71)for(let y=48.5;y<472;y+=51)if(!blocked({x,y}))free.push({x,y});
  assert(free.length>10);
  drag(free[0],0);assert(dist(G.hero,free[0])<.01);
  const spot=free.find(q=>!blocked(q));drag(spot,1);
  assert.equal(G.units.length,2);assert(blocked(spot));
  preview(spot,2);build(2);assert.equal(G.units.length,2);
  start(i);
  let coverage=p=>G.road.reduce((s,r)=>{for(let j=0;j<r.end-r.start;j+=15)s+=+(Math.hypot(p.x-r.x-j*r.dx,p.y-r.y-j*r.dy)<170);return s},0);
  for(let r of G.road){
   let t=(r.end-r.start)/2,x=r.x+r.dx*t,y=r.y+r.dy*t;
   assert(blocked({x,y}));assert(blocked({x:x+76*r.dy,y:y-76*r.dx}))
  }
  assert(blocked({x:10,y:5}));
  let pads=maps[i][1].map(site).filter(p=>!blocked(p)).sort((p,q)=>coverage(q)-coverage(p));
  let queue=[0,2,5,4,3,2,5,1];
  while(!G.over){
   while(queue.length&&pads.length&&G.cash>=guns[queue[0]][1]){
    let q=pads.shift(),k=queue.shift();preview(q,k);build(k);assert(blocked(q));
   }
   if(!queue.length||!pads.length)for(let p of G.units)if(p.k>0&&p.l<7){G.selected=p;upgrade([0,1,0,1,0,0][p.l-1]);clearPick()}
   fight();draw()
  }
  if(G.hp<=0){losses.push([i,G.wave]);data.stars[i]=1}
  else {assert.equal(G.drops.length,2);if(i%4===3)assert.equal(G.drops[1].q,3);min=Math.min(min,G.hp)}
  for(let g of G.drops)if(bonus(g)>stat(g.s))change(g.id,0)
 }
 let spare=data.gear.find(g=>!data.wear.includes(g.id));
 lockGear(spare.id);change(spare.id,2);assert(data.gear.includes(spare));lockGear(spare.id);
 change(spare.id,1);assert.equal(spare.rank,1);
 change(spare.id,2);assert(!data.gear.includes(spare));
 assert.equal(JSON.parse(localStorage.riftwatch1).gear.length,79);
 console.log({losses,min,level:level(),items:data.gear.length});assert.equal(losses.length,0)
}
