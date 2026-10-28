import type {ScenarioInputs,ProjectionResult} from '../domain/scenarioProjection';

type Pair=readonly [string,string];
export type SimulatorReport={
 scenario:ScenarioInputs;projection:ProjectionResult;
 summary:ReadonlyArray<Pair>;influences:ReadonlyArray<Pair>;guide:ReadonlyArray<string>;
};
const htmlEntities:Record<string,string>={
 '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
};
const esc=(s:string)=>s.replace(/[&<>"']/g,char=>htmlEntities[char]??char);
const paragraph=(text:string)=>'<p>'+esc(text)+'</p>';
const section=(title:string,items:ReadonlyArray<Pair>)=>
 '<h2>'+esc(title)+'</h2><div class="grid">'+items.map(([label,value])=>
 '<div><b>'+esc(value)+'</b><small>'+esc(label)+'</small></div>').join('')+'</div>';
/** Same scenario inputs and projection result feed both screen and printable A4. */
export function simulatorPrintHtml(report:SimulatorReport):string{
 const {scenario:s,projection:p,summary,influences,guide}=report;
 const pointText=p.points.map(point=>
  '<tr><td>'+point.week+'</td><td>'+point.scenario.toFixed(1)+
  '</td><td>'+point.baseline.toFixed(1)+'</td><td>'+
  point.cautious.toFixed(1)+'</td></tr>').join('');
 return '<!doctype html><html><head><meta charset="utf-8"/><title>fitmacros Simulator</title>'+
 '<style>@page{size:A4;margin:17mm}body{font:13px system-ui,Arial;color:#171b1e;line-height:1.5}'+
 'h1{font-size:25px;margin:0}h2{font-size:16px;margin:24px 0 10px}'+
 '.muted{color:#646c75}.hero{padding:18px;background:#f4f7f5;border-radius:18px;margin-top:14px}'+
 '.large{font-size:25px;font-weight:700;margin:6px 0}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}'+
 '.grid div{padding:10px;background:#f3f5f6;border-radius:10px}small{display:block;color:#646c75}'+
 'table{border-collapse:collapse;width:100%;margin-top:12px}td,th{text-align:left;border-bottom:1px solid #ddd;padding:5px}'+
 'ul{padding-left:20px}li{margin:6px 0}</style></head><body>'+
 '<h1>Simulator</h1><p class="muted">Scenarios &amp; Projections</p>'+
 '<div class="hero"><div class="muted">SIMULATION OUTLOOK</div>'+
 '<div class="large">'+s.currentWeightKg.toFixed(1)+' kg &rarr; '+
 p.projectedWeightKg.toFixed(1)+' kg</div>'+paragraph(p.status)+
 paragraph('Average weekly change: '+p.weeklyChangeKg.toFixed(2)+' kg')+
 paragraph('Estimated time to goal: '+(p.weeksToGoal===null?'Beyond horizon':p.weeksToGoal+' weeks'))+
 '</div><h2>Projected Weight</h2>'+
 '<p class="muted">Week · Scenario · Baseline · Conservative (kg)</p>'+
 '<table><thead><tr><th>Week</th><th>Scenario</th><th>Baseline</th><th>Conservative</th></tr></thead><tbody>'+
 pointText+'</tbody></table>'+
 section('Scenario Summary',summary)+section('Advanced Influences',influences)+
 '<h2>Guide</h2><ul>'+guide.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul>'+
 '<p class="muted">This simulation is illustrative and does not modify saved targets or profile.</p>'+
 '</body></html>';
}
