import test from 'node:test';
import assert from 'node:assert/strict';
import {headerTransition,calendarHiddenBelowFade} from '../../src/ui/headerTransition';
test('compact date appears only after calendar travels physically beneath blurred header',()=>{
 const contentTop=78,calendarHeight=72,fadeBottom=65;
 assert.equal(calendarHiddenBelowFade(0,contentTop,calendarHeight,fadeBottom),false);
 assert.equal(calendarHiddenBelowFade(118,contentTop,calendarHeight,fadeBottom),false);
 assert.equal(calendarHiddenBelowFade(119,contentTop,calendarHeight,fadeBottom),true);
 assert.equal(headerTransition(80).showCompactDate,false);
 assert.equal(headerTransition(120).showCompactDate,true);
 assert.equal(headerTransition(100).showCompactDate,false);
 assert.equal(headerTransition(145).dateOpacity,1);
});
