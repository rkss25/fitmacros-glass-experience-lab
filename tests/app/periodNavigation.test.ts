import test from 'node:test';
import assert from 'node:assert/strict';
import {formatLogDate,periodRangeLabel,shiftPeriodAnchor} from '../../src/ui/periodNavigation';

test('logged ISO dates are expressed as exact short US month date independent of locale',()=>{
 assert.equal(formatLogDate('2026-10-21'),'Oct 21, 2026');
 assert.equal(formatLogDate('2027-01-02'),'Jan 2, 2027');
});
test('week navigation retains weekday with a single true date authority',()=>{
 assert.equal(shiftPeriodAnchor('2026-10-21','Weekly',-1),'2026-10-14');
 assert.equal(periodRangeLabel('2026-10-21','Weekly'),'Oct 19 – Oct 25');
 assert.equal(periodRangeLabel('2026-10-14','Weekly'),'Oct 12 – Oct 18');
});
test('monthly and yearly period stepping clamps to valid days and formats the displayed range',()=>{
 assert.equal(shiftPeriodAnchor('2026-03-31','Monthly',-1),'2026-02-28');
 assert.equal(shiftPeriodAnchor('2024-02-29','Yearly',1),'2025-02-28');
 assert.equal(periodRangeLabel('2026-10-21','Monthly'),'October 2026');
 assert.equal(periodRangeLabel('2026-10-21','Yearly'),'Nov 2025 – Oct 2026');
});
