import test from 'node:test';
import assert from 'node:assert/strict';
import {plusDeformation} from '../../src/ui/plusDeformation';

test('Plus deformation rests at its exact original circle',()=>{
 assert.deepEqual(plusDeformation(0,0,62),{scaleX:1,scaleY:1,offsetX:0,offsetY:0});
});

test('even extreme horizontal drags stay anchored and never inflate both axes',()=>{
 const right=plusDeformation(2000,1500,62);
 const left=plusDeformation(-2000,1500,62);
 assert.ok(right.scaleX>1&&right.scaleX<=1.10);
 assert.equal(right.scaleY,1);
 assert.ok(right.offsetX>0&&right.offsetX<=3.11);
 assert.equal(right.offsetY,0);
 assert.equal(left.scaleX,right.scaleX);
 assert.equal(left.offsetX,-right.offsetX);
});

test('vertical drag stretches the height only and respects both directions',()=>{
 const down=plusDeformation(0,500,62);
 const up=plusDeformation(0,-500,62);
 assert.equal(down.scaleX,1);
 assert.ok(down.scaleY>1&&down.scaleY<=1.10);
 assert.equal(down.offsetX,0);
 assert.ok(down.offsetY>0&&up.offsetY<0);
 assert.equal(up.scaleY,down.scaleY);
});

test('diagonal drag chooses one principal axis; invalid coordinates remain safe',()=>{
 const diagonal=plusDeformation(70,72,62);
 assert.equal(diagonal.scaleX,1);
 assert.ok(diagonal.scaleY>1);
 assert.deepEqual(plusDeformation(Number.NaN,Number.POSITIVE_INFINITY,62),
  {scaleX:1,scaleY:1,offsetX:0,offsetY:0});
});
