const assert=require('node:assert/strict');
const model=require('../js/red.js');
assert.deepEqual(model([0,0,0],8,1,6),{peak:0,peaks:[0,0,0],meters:0,mean:0,max:0,extra:0});
assert.equal(model([30,30,30],10,1,5).peak,0);
assert.equal(model([30,30,30],20,2,5).peak,0);
const slow=model([2,0,0],200,1,6);
assert.equal(slow.peak,1);
assert.equal(slow.mean,25);
assert.equal(slow.max,50);
assert.equal(slow.meters,6);
assert.equal(model([0,0,2],200,1,6).extra,100);
assert.equal(model([2,1,0],200,1,6).max,100);
for(const counts of [[10,30,12],[3,0,21],[500,500,500],[0,13,0]]){
 const a=model(counts,17.5,1,6);
 const b=model(counts,17.5,2,6);
 assert.ok(a.max>=b.max && a.peak>=b.peak && a.mean>=b.mean);
}
console.log('PASS parking queue');
