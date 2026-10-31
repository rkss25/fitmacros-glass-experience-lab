import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {formatSelectedMetricDate} from '../../src/ui/periodNavigation';
import {metricDaily} from '../../src/ui/metricMath';
import {moveDate} from '../../src/ui/weekCalendar';
import type {LogEntry} from '../../src/domain/types';

test('metric selected dates follow one existing en-US display convention everywhere',()=>{
 assert.equal(formatSelectedMetricDate('2026-10-30'),'Fri, Oct 30, 2026');
 assert.equal(formatSelectedMetricDate('2027-01-02'),'Sat, Jan 2, 2027');
 assert.equal(formatSelectedMetricDate('2026-10-30',true),'October 2026');
 const detail=readFileSync('app/metric.tsx','utf8');
 assert.match(detail,/formatSelectedMetricDate\(chosen\.start,period==='Yearly'\)/);
 assert.doesNotMatch(detail,/toLocaleDateString\(undefined/);
});

test('same log dates always yield the same streak, regardless of rendering platform',()=>{
 const today='2026-10-30';
 // Deliberate preceding break: 41 days back is absent in the demo history.
 const previous40=Array.from({length:40},(_,i)=>({
  date:moveDate(today,-(i+1))
 } as LogEntry));
 const todaysEntry={date:today} as LogEntry;
 // A historic day is stable even when the test runs on another calendar date.
 const prior=metricDaily(previous40,'streak',moveDate(today,-1),67.5).value;
 const current=metricDaily([...previous40,todaysEntry],'streak',today,67.5).value;
 assert.equal(prior,40);
 assert.equal(current,41);
 assert.equal(metricDaily([...previous40,todaysEntry],'streak',today,67.5).value,current);
});

test('Streak and demo-history state still use one shared canonical implementation',()=>{
 const math=readFileSync('src/ui/metricMath.ts','utf8');
 const demo=readFileSync('src/data/demo.tsx','utf8');
 const fixture=readFileSync('src/data/demoHistory.ts','utf8');
 const detail=readFileSync('app/metric.tsx','utf8');
 assert.match(math,/if\(metric==='streak'\)return \{value:streakForDay\(entries,day\),known:true,partial:false\}/);
 assert.match(fixture,/const skipDay=daysBack%41===0/);
 assert.match(demo,/const KEY='fitmacros-lab-demo-v1'/);
 assert.match(demo,/AsyncStorage\.getItem\(KEY\)/);
 assert.match(demo,/visibleDiaryEntries\(state,history\)/);
 assert.match(detail,/metricDaily\(state\.entries,'streak',viewAnchor,state\.profile\.weightKg\)\.value/);
});

test('Simulator native and browser use the exact same canonical A4 report source',()=>{
 const screen=readFileSync('app/(main)/simulator.tsx','utf8');
 const adapter=readFileSync('src/ui/simulatorPdfExport.ts','utf8');
 const report=readFileSync('src/ui/simulatorReport.ts','utf8');
 const deps=JSON.parse(readFileSync('package.json','utf8')).dependencies;
 assert.match(screen,/exportSimulatorPdf\(\{scenario,projection:results,summary,influences,guide\}\)/);
 assert.match(screen,/testID="simulator-export-pdf"/);
 assert.match(screen,/Preparing PDF…/);
 assert.match(screen,/Export PDF/);
 assert.doesNotMatch(screen,/Share\.share|Share Outlook|message:report/);
 assert.match(adapter,/const html=simulatorPrintHtml\(report\)/);
 assert.match(adapter,/Platform.OS==='web'/);
 assert.match(adapter,/popup\.print\(\)/);
 assert.match(adapter,/Print\.printToFileAsync\(\{html,width:595,height:842\}\)/);
 assert.match(adapter,/Sharing\.isAvailableAsync\(\)/);
 assert.match(adapter,/Sharing\.shareAsync\(file\.uri/);
 assert.match(adapter,/mimeType:'application\/pdf'/);
 assert.match(adapter,/file\.numberOfPages<1/);
 assert.match(report,/@page\{size:A4/);
 assert.equal(deps['expo-print'],'~57.0.2');
 assert.equal(deps['expo-sharing'],'~57.0.24');
});
