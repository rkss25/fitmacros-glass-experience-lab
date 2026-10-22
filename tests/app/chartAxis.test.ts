import test from 'node:test';
import assert from 'node:assert/strict';
import {chartAxis,visibleXAxisTicks} from '../../src/ui/chartAxis';
test('each period uses its own actual values with exactly four Y-axis labels',()=>{
 const weekly=chartAxis([{value:2300,known:true},{value:1450,known:true}]);
 const yearly=chartAxis([{value:1300,known:true},{value:1460,known:true}]);
 assert.equal(weekly.ticks.length,4);assert.equal(yearly.ticks.length,4);
 assert.ok(weekly.max>2300&&weekly.max<2520);assert.ok(yearly.max>1460&&yearly.max<1600);
 assert.ok(yearly.max<weekly.max,'yearly scale must not inherit historical daily peaks');
 assert.equal(weekly.ticks[0],0);assert.equal(weekly.ticks[3],weekly.max);
});
test('goal sets minimum ceiling and visible high is scaled with modest headroom',()=>{
 const below=chartAxis([{value:1600,known:true}],2000);
 assert.ok(below.max>2000&&below.max<2200);
 const above=chartAxis([{value:2350,known:true}],2000);
 assert.ok(above.max>2350&&above.max<2600);
 const unknown=chartAxis([{value:9900,known:false}],1800);
 assert.ok(unknown.max>1800&&unknown.max<2000);
 assert.equal(above.ticks[3],above.max);
});
test('zero, empty and fractional datasets have readable safe scales',()=>{
 const zero=chartAxis([{value:0,known:true},{value:999,known:false}]);
 const tiny=chartAxis([{value:.08,known:true}]);
 assert.ok(zero.max>0);assert.ok(tiny.max>=.08&&tiny.max<1);
 assert.equal(new Set(tiny.ticks).size,4);
});
test('responsive X labels use horizontal sparse ticks without removing bars',()=>{
 const month=Array.from({length:31},(_,i)=>String(i+1));
 const year=['Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'];
 assert.deepEqual(visibleXAxisTicks(month,'Monthly',400).map(t=>t.label),['1','5','10','15','20','25','30']);
 assert.deepEqual(visibleXAxisTicks(year,'Yearly',350).map(t=>t.label),['Nov','Jan','Mar','May','Jul','Sep']);
 assert.equal(visibleXAxisTicks(year,'Yearly',300).length,6);
 assert.equal(visibleXAxisTicks(['M','T','W','T','F','S','S'],'Weekly',320).length,7);
});
