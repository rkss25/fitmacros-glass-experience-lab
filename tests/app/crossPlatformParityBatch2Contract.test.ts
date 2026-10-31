import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('insights cards use existing shared compact heights instead of platform-only taller cards',()=>{
 const metric=src('src/ui/MetricTile.tsx');
 const tokens=src('src/ui/tokens.ts');
 assert.match(tokens,/export const widgetHeight=\{daily:112,insights:174,combined:180\} as const/);
 assert.match(metric,/const height=combo\?widgetHeight.combined:widgetHeight.insights/);
 assert.match(metric,/height=\{103\}/);
 assert.match(metric,/export function MetricTile\(/); // keeps canonical public component
 assert.doesNotMatch(metric,/Platform\.OS|combo\?194:190/);
 assert.match(metric,/width:'100%',height\}\}>/);
 assert.match(metric,/accessibilityLabel=\{'View '\+widgetLabel\(metric\)\+' insights'\}/);
});

test('widget typography is semantic and compact, not a global enlargement',()=>{
 const metric=src('src/ui/MetricTile.tsx');
 const tokens=src('src/ui/tokens.ts');
 assert.match(tokens,/export const widgetText=\{title:15,supporting:12,unit:12\.5,micro:11\.5\} as const/);
 assert.match(metric,/fontSize:widgetText.title/);
 assert.match(metric,/fontSize:widgetText.unit/);
 assert.match(metric,/fontSize:widgetText.supporting/);
 assert.match(metric,/fontSize:widgetText.micro/);
 assert.match(metric,/fontSize:23,/);
 assert.match(metric,/fontSize:28,/);
 assert.doesNotMatch(metric,/fontSize:Platform\.OS/);
 assert.match(metric,/numberOfLines=\{1\}/);
 assert.match(metric,/adjustsFontSizeToFit/);
});

test('chart axis labels share readable sizes while retaining axis/data geometry and selected accent',()=>{
 const chart=src('src/ui/TrendChart.tsx');
 const tokens=src('src/ui/tokens.ts');
 assert.match(tokens,/export const chartText=\{yAxis:12,compactYAxis:11,xAxis:12\} as const/);
 assert.match(chart,/fontSize:compact\?chartText.compactYAxis:chartText.yAxis/);
 assert.match(chart,/fontSize:chartText.xAxis/);
 assert.doesNotMatch(chart,/Platform\.OS/);
 assert.match(chart,/chartAxis\(points,target\)/);
 assert.match(chart,/visibleXAxisTicks\(points\.map\(p=>p.label\),period,innerWidth\)/);
 assert.match(chart,/color:selectedIndex===index\?colors.accent:colors.muted/);
 assert.match(chart,/accessibilityState=\{\{selected\}\}/);
 assert.match(chart,/width:compact\?32:41/);
});

test('insights responsive widths and other UI stay owned by existing components',()=>{
 const insights=src('app/(main)/insights.tsx');
 const metric=src('src/ui/MetricTile.tsx');
 assert.match(insights,/const usableWidth=wide\?/);
 assert.match(insights,/const widgetWidth=\(usableWidth-spacing.widgetGap\)\/2/);
 assert.match(insights,/width:combo\?usableWidth:widgetWidth/);
 assert.match(insights,/<MetricTile metric=\{metric\} mode="insights"/);
 assert.match(metric,/if\(props.mode==='daily'\)return <DailyGoalTile/);
 assert.match(metric,/return <InsightMetricTile/);
});
