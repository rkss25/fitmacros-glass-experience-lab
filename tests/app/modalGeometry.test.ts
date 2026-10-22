import test from 'node:test';
import assert from 'node:assert/strict';
import {positionAnchoredMenu} from '../../src/ui/modalGeometry';

test('anchored menu flips above a trigger near the reserved navigation boundary',()=>{
 const menu=positionAnchoredMenu({x:320,y:680,width:44,height:44},
  {width:390,height:844,top:40,bottom:125},{width:230,height:132});
 assert.equal(menu.openAbove,true);
 assert.ok(menu.top+menu.height<=680);
 assert.ok(menu.left>=12);
 assert.ok(menu.left+230<=390-12);
});
test('anchored menu opens below near the top and clamps inside safe horizontal margins',()=>{
 const menu=positionAnchoredMenu({x:2,y:85,width:44,height:44},
  {width:390,height:844,top:42,bottom:125},{width:230,height:132});
 assert.equal(menu.openAbove,false);
 assert.ok(menu.top>=129);
 assert.ok(menu.left>=12);
});
