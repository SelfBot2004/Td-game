const fs=require('fs'),assert=require('node:assert/strict');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},noop=()=>{},context=new Proxy({},{get:(_,k)=>k==="createRadialGradient"?()=>({addColorStop:noop}):noop});
const document={getElementById:id=>elements[id]??={close:noop,showModal:noop,getContext:()=>context,getBoundingClientRect:()=>({width:1100,height:510,left:0,top:0})},createElement:()=>({getContext:()=>context})},localStorage={},window={},requestAnimationFrame=noop;
localStorage.riftwatch1=JSON.stringify({mastery:{1:300,2:99},scrap:40,gear:[{id:12,s:0,q:0,w:0,rank:0,roll:4,favourite:true}],wear:[12,null,null]});
eval(script+';\n('+test.toString()+')()');
function test(){
 assert(!claimWeaponMastery(2,0));assert(!chooseWeaponTrim(1,1));
 assert(claimWeaponMastery(1,0));assert(!claimWeaponMastery(1,0));
 assert(claimWeaponMastery(1,1));assert(!claimWeaponMastery(1,2));
 assert.equal(data.scrap,85);assert(chooseWeaponTrim(1,1));assert.equal(weaponMasteryTrim(1),'#82e1ff');
 assert(chooseWeaponTrim(1,-1));assert.equal(weaponMasteryTrim(1),null);
 assert.deepEqual(data.mastery,{1:300,2:99});assert(data.gear[0].favourite);
 assert.equal(JSON.parse(localStorage.riftwatch1).masteryClaims['1:1'],true);
 data.weaponTrim[2]=1;assert.equal(weaponMasteryTrim(2),null);
 benchBackup='{}';assert(!chooseWeaponTrim(1,0));benchBackup=null;
 start(0);assert(!chooseWeaponTrim(1,0));assert.equal(data.scrap,85);
 console.log('Mastery milestones: qualification, no duplicate payout, trim gating and isolation passed');
}
