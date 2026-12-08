import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {toastColors,toastDimensions,toastDurationMs,toastLifetime,toastMessage} from '../../src/ui/toastPolicy';

const read=(p:string)=>readFileSync(p,'utf8');

test('status toast has fixed default dimensions, semantic badges and bounded lifetime',()=>{
 assert.deepEqual(toastDimensions,{width:280,height:54,iconSize:32,fontSize:15});
 assert.deepEqual(toastDurationMs,{success:2000,failure:3000,warning:3000});
 for(const kind of ['success','failure','warning'] as const){
  assert.ok(toastColors[kind].fill);
  assert.equal(toastLifetime(kind,true),5000);
 }
 assert.equal(toastMessage('  Entry\n saved  '),'Entry saved');
 assert.equal(toastMessage(' \t '),'');
});

test('one master routes the same nonblocking native capsule to the foremost presentation',()=>{
 const toast=read('src/ui/ToastMaster.tsx'),layout=read('app/_layout.tsx'),modal=read('src/ui/ModalPresentation.tsx');
 assert.equal((layout.match(/<ToastMaster\/>/g)||[]).length,1);
 assert.match(modal,/<ToastHost enabled=\{toastPresentation.enabled\}/);
 assert.match(modal,/toastPresentation\.complete\(\)/);
 assert.match(toast,/toastMotionFrame\(/);
 assert.match(modal,/<ToastLayer>/);
 assert.match(toast,/current.host!==id/);
 assert.match(toast,/clearTimer\(\);\s*const id=\+\+sequence/);
 assert.match(toast,/snapshot.toast\?\.id!==id/);
 assert.match(toast,/toastLifetime\(kind,screenReader\)/);
 assert.match(toast,/<GlassSurface variant="popup"/);
 assert.match(toast,/pointerEvents="none"/);
 assert.match(toast,/numberOfLines=\{1\}/);
 assert.match(toast,/Haptics.notificationAsync\(hapticKind\[kind\]\)/);
 assert.match(toast,/announceForAccessibility/);
 assert.match(toast,/useReducedMotion\(\)/);
 assert.doesNotMatch(toast,/<Modal |opacity:|onPress=/);
 assert.doesNotMatch(read('app/(main)/today.tsx'),/copyFeedback|Dismiss copy confirmation/);
 assert.doesNotMatch(read('app/profile.tsx'),/setSaved\(/);
 assert.doesNotMatch(read('app/goals.tsx'),/setSaved\(/);
 assert.match(read('app/(main)/today.tsx'),/await updateEntries\(copies\);\s*showToast\('success'/);
 assert.match(read('src/ui/SimulatorPanel.tsx'),/showToast\('failure','PDF export failed'\)/);
 assert.match(read('app/(main)/today.tsx'),/showToast\('warning','No entries copied'\)/);
});

test('Log Food restoration candidate retains native dismissal ownership and shared dock geometry',()=>{
 const log=read('src/ui/LoggingModal.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx'),geo=read('src/ui/taskDockGeometry.ts');
 assert.match(log,/composerPhaseRef.current='closing';if\(!nativeIos\)Keyboard.dismiss\(\);setComposerPhase\('closing'\)/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/<View pointerEvents="box-none" style=\{\{paddingHorizontal:taskDockExtraSideInset\(active\)\}\}>\{children\}<\/View>/);
 assert.match(geo,/spacing.screen\+taskDockExtraSideInset\(active\)/);
 assert.match(geo,/export const taskDockKeyboardGap=spacing.sm/);
});
