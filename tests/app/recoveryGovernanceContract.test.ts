import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const src=(file:string)=>readFileSync(file,'utf8');

test('only one active engineering and visual contract; history is archived',()=>{
 const root=src('AGENTS.md');
 const eng=src('docs/ACTIVE_ENGINEERING_CONTRACT.md');
 const visual=src('docs/SHARED_UI_EXPERIENCE_CONTRACT.md');
 const quality=src('docs/QUALITY_GATES.md');
 const skill=src('.agents/skills/liquid-glass/SKILL.md');
 for(const phrase of ['github-direct-main-delivery/SKILL.md','github-connected-local-delivery/SKILL.md']){
  assert.ok(root.includes(phrase));
  assert.ok(eng.includes(phrase));
 }
 assert.ok(eng.includes('Workflow A is the default'));
 assert.ok(eng.includes('Workflow B requires explicit user selection'));
 assert.ok(visual.includes('UICalendarView'));
 assert.ok(visual.includes('Toggle'));
 assert.ok(quality.includes('NOT TESTED'));
 assert.ok(skill.includes('## Recovery'));
 assert.ok(skill.includes('## Anti-pattern'));
 for(const file of ['AGENTS','README','ACTIVE_ENGINEERING_CONTRACT',
  'SHARED_UI_EXPERIENCE_CONTRACT','QUALITY_GATES','HANDOFF',
  'CURRENT_STATE','DECISIONS','LIQUID_GLASS_SKILL']){
  assert.ok(existsSync('docs/archive/'+file+'_PRE_RECOVERY_2026-11-01.md'),file);
 }
});
test('current contracts reject oversized checks, fake tabs and resizing modal',()=>{
 const menu=src('src/ui/NativeValueMenu.ios.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 const detail=src('src/ui/LogTaskSummary.tsx');
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 assert.match(menu,/onIsOnChange/);
 assert.doesNotMatch(menu,/systemImage=\{selected.includes/);
 assert.match(modal,/maxHeight:calendarMaxHeight/);
 assert.match(modal,/onContentSizeChange=\{onFixedContentSizeChange\}/);
 assert.match(modal,/<View testID="go-to-date-calendar-content">\{children\}<\/View>/);
 assert.doesNotMatch(modal,/bottom-task-tab-occlusion/);
 assert.match(detail,/borderColor:colors.line,borderRadius:radii.field/);
 assert.match(detail,/fontSize:12,fontWeight:'500',color:colors.muted/);
 assert.match(swift,/UICalendarView\(\)/);
 assert.match(swift,/UICalendarSelectionSingleDate/);
 assert.match(swift,/UICalendarSelectionMultiDate/);
 assert.doesNotMatch(swift,/LazyVGrid/);
});
