import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('scenario edits remain local to their baseline and do not use synchronous effect resets',()=>{
 const source=readFileSync('src/ui/SimulatorPanel.tsx','utf8');
 assert.doesNotMatch(source,/useEffect\(\(\)=>setScenario\(baseline\)/);
 assert.match(source,/scenarioDraft\?\.baseline===baseline\?scenarioDraft\.value:baseline/);
 assert.match(source,/setScenarioDraft\(\{baseline,value\}\)/);
 assert.match(source,/export const SimulatorPanel=forwardRef/);
 assert.match(source,/projectScenario/);
 assert.match(source,/exportSimulatorPdf/);
});
