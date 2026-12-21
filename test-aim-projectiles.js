const fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const noop=()=>{},elements={},rotations=[];
const context=new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop:noop}):k==='rotate'?angle=>rotations.push(angle):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context},createElement:()=>({getContext:()=>context})};
const localStorage={},window={},requestAnimationFrame=noop;
eval(script+';\n('+test.toString()+')()');
function test(){
 start(0);data.lowFX=false;
 const p={x:500,y:250,k:0,wait:1,angle:Math.PI-.06};
 const m={x:410,y:230,d:70,k:0,hp:500,max:500};
 G.units=[p];G.mobs=[m];G.time=2;
 trackAim(p,1/60);
 assert(p.angle>Math.PI-.06&&p.angle<Math.PI+.3,'crosses wrapped angle by shortest route');
 m.x=530;m.y=310;const previous=p.angle;trackAim(p,1/60);
 assert(Math.abs(p.angle-previous)<=14/60+1e-9&&p.angle!==previous,'tracks while cooling without snapping');
 assert.equal(m.hp,500,'tracking cannot change combat');
 for(let k=0;k<9;k++){
  p.k=k;m.hp=m.max=500;visualState().shots.length=0;G.mobs=[m];shoot(p,m);
  const primary=visualState().shots.find(f=>f.weapon===k);assert(primary,'shot tagged by weapon');
  const {x,y}=turretMuzzle(p);
  assert.deepEqual([primary.x,primary.y],[x,y],'launch starts at the animated muzzle');
  if(k<8){
   rotations.length=0;unit(p);assert(rotations.includes(p.angle),'visible mount follows aim');
   assert(Math.abs(Math.sin(p.angle)*(m.x-x)-Math.cos(p.angle)*(m.y-8-y))<1e-7,'muzzle axis meets the enemy centre');
  }else assert.deepEqual([x,y],[p.x,p.y-55],'pulse beacon remains fixed');
  assert(m.hp<500,'damage still resolves on the existing tick');
  assert(primary.t>0&&primary.t<=.18);
  draw();
 }
 p.k=1;m.hp=500;shoot(p,m);const side=p.barrelSide;shoot(p,m);assert.equal(p.barrelSide,-side);
 const realLine=line;let calls=[];
 try{
  line=(points)=>calls.push(points);
  const effect={x:30,y:50,u:230,v:50,weapon:3,life:.15,t:.13,color:'#ff8842'};
  data.lowFX=true;drawShotTrail(effect);assert.equal(calls.length,1);
  const early=calls[0][1][0];calls=[];drawShotTrail({...effect,t:.04});
  assert(calls[0][1][0]>early,'cannon head advances in reduced-effects mode too');
  calls=[];drawShotTrail({...effect,weapon:5});assert.equal(calls[0][1][0],230,'Rail remains instant');
  assert.equal(turretRecoil(p),0,'reduced effects disables recoil');
 }finally{line=realLine}
 // Run the production RAF path at 30 FPS and x5: sim time advances far faster
 // than the tracer lifetime, but the shot still displays and then progresses.
 start(0);data.lowFX=true;data.fpsLimit=30;data.sound=false;
 Object.assign(p,{k:3,angle:0});G.units=[p];G.mobs=[m];m.hp=500;shoot(p,m);
 G.speed=5;last=0;
 const view=visualState(),trail=view.shots[0];
 const originalTrail=drawShotTrail;let painted=[];
 try{
  drawShotTrail=(f,progress)=>{if(f===trail)painted.push(progress)};
  frame(1000/30);frame(2000/30);frame(3000/30);
 }finally{drawShotTrail=originalTrail}
 assert(G.time>.4,'5x simulation advanced');
 assert.equal(painted.length,3);assert.equal(painted[0],0);assert(painted[2]>painted[1]&&painted[1]>0);
 for(const [cap,refresh] of [[30,60],[60,90],[60,120],[90,120]]){
  drawBattle=null;const paint=[];
  for(let i=0;i<refresh*10;i++)if(paintDue(i*1000/refresh,cap))paint.push(i);
  assert(Math.abs(paint.length-10*cap)<=1,JSON.stringify({cap,refresh,draws:paint.length}));
 }
 assert(Math.abs(approachAngle(Math.PI-.05,-Math.PI+.1,.08)-(Math.PI+.03))<1e-12);
 G.hero=p;G.active=false;G.pilot=true;G.auto=true;G.wave=0;G.delay=.8;hud();
 assert.equal(elements.hudPhase.textContent,'Next in 1s');
 G.active=true;pauseGame();assert.equal(elements.hudPhase.textContent,'Paused');
 console.log('Aim, alternating twin muzzle, render calls, travelling shots and reduced effects pass');
}
