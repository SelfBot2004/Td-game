const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
eval(script+';\n('+test.toString()+')()');
function test(){
 const item=(id,s=0,q=0)=>({id,s,q,w:id%10,roll:4+q*6+id%10,rank:0});
 data.gear=[item(1),item(2),item(3),item(4),item(5),item(6),item(7),item(8,1)];data.uid=8;data.scrap=100;
 data.gear[0].locked=true;data.gear[1].favourite=true;data.wear=[3,null,null];data.loadouts=[[4,null,null]];
 assert.deepEqual(fusionRecipe(0,0).parts.map(g=>g.id),[5,6,7]);
 assert(!fuseGear(0,0,true));assert.equal(data.scrap,100);
 data.gear[4].favourite=true;assert(!fuseGear(0,0,true));assert.equal(data.scrap,100);
 data.gear[4].favourite=false;assert(!fuseGear(0,0));assert(fuseGear(0,0,true));
 assert.deepEqual(data.gear.map(g=>g.id),[9,1,2,3,4,8]);assert.equal(data.gear[0].q,1);assert.equal(data.scrap,70);
 assert(data.collection['7:1']);assert.deepEqual(data.wear,[3,null,null]);assert.deepEqual(data.loadouts,[[4,null,null]]);
 change(4,2);scrapCommon();assert(data.gear.some(g=>g.id===4));
 assert(!fuseGear(0,2,true));assert(!fuseGear(0,0,true));
 console.log('Fusion: actual confirmation, stale preview, protective locks, tier bounds and exact cost passed');
}
