import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {metricUnit} from '../../src/ui/metricMath';

test('metric labels use lowercase ml without changing mass or energy units',()=>{
 assert.equal(metricUnit('water'),'ml');
 assert.equal(metricUnit('protein'),'g');
 assert.equal(metricUnit('calories'),'kcal');
});

test('daily goal cards can wrap their remaining amount and grow instead of clipping',()=>{
 const source=readFileSync('src/ui/MetricTile.tsx','utf8');
 const daily=source.slice(source.indexOf('function DailyGoalTile'),source.indexOf('function InsightMetricTile'));
 assert.match(daily,/minHeight:widgetHeight\.daily/);
 assert.doesNotMatch(daily,/\bheight:widgetHeight\.daily/);
 const detail=daily.match(/<Text\b[^>]*>\{detail\}<\/Text>/)?.[0]??'';
 assert.ok(detail,'status text is rendered');
 assert.doesNotMatch(detail,/numberOfLines|adjustsFontSizeToFit/);
 assert.match(daily,/goalLabel=hasTarget\?[^\n]*:' '\+unit;/);
});
