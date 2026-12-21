const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
localStorage.riftwatch1=JSON.stringify({wear:[11,12,null],gear:[
 {id:11,s:0,q:0,w:0,roll:4,rank:0},
 {id:12,s:1,q:0,w:0,roll:5,rank:0},
 {id:13,s:0,q:0,w:0,roll:9,rank:0},
 {id:14,s:0,q:0,w:0,roll:2,rank:0}]});
eval(script+';\n('+test.toString()+')()');
function test(){
 assert.equal(data.loadouts,undefined);assert(storeLoadout(0));
 data.wear=[13,12,null];assert(storeLoadout(1));assert(restoreLoadout(0));
 assert.deepEqual(data.wear,[11,12,null]);data.wear[0]=13;assert.deepEqual(data.loadouts[0],[11,12,null]);
 assert(restoreLoadout(0));assert(favouriteGear(14));favouritesOnly=true;
 assert.deepEqual(filterGear().map(g=>g.id),[14]);
 change(14,2);assert(data.gear.some(g=>g.id===14));
 scrapCommon();assert(data.gear.some(g=>g.id===14));assert(data.gear.some(g=>g.id===13));
 assert(restoreLoadout(1));assert(restoreLoadout(0));
 delete data.loadouts[1];scrapCommon();assert(!data.gear.some(g=>g.id===13));
 data.loadouts[1]=[13,12,null];
 assert(!restoreLoadout(1));assert.deepEqual(data.wear,[11,12,null]);
 data.loadouts[2]=[12,11,null];assert(!restoreLoadout(2));
 assert.deepEqual(JSON.parse(localStorage.riftwatch1).wear,[11,12,null]);
 console.log('Gear: save migration, favourite protection, swap, stale/wrong-slot rejection passed');
}
