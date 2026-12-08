import test from 'node:test';
import assert from 'node:assert/strict';
import {createDiaryNavigation,diaryDayForRoute,restoreMainRoute,completeDiarySave,type DiaryRoute} from '../../src/ui/diaryNavigation';
import {toastMotionFrame,syncToastPresentation,completeToastPresentation} from '../../src/ui/toastPolicy';
import {createSubmissionGate} from '../../src/ui/submissionGate';
import {upsertStoredEntries} from '../../src/data/diaryEntries';
import type {LogEntry} from '../../src/domain/types';

const today='2026-12-08',past='2026-12-01',other='2026-11-28';
function fixture(canGoBack=true){
 const diary=createDiaryNavigation(today),events:(DiaryRoute|'back')[]=[];
 const router={replace:(route:DiaryRoute)=>events.push(route),back:()=>events.push('back'),canGoBack:()=>canGoBack};
 return {diary,events,router};
}
test('same-day save on a locally selected past date leaves the exact route and snapshot alone',()=>{
 const {diary,events,router}=fixture();
 diary.selectDay(past);const before=diary.getSnapshot();
 let notifications=0;const unsubscribe=diary.subscribe(()=>notifications++);
 completeDiarySave(diary,router,past,true);
 assert.equal(diary.getSnapshot(),before);assert.equal(notifications,0);
 assert.deepEqual(events,[]);assert.equal(diaryDayForRoute(before,undefined,today),past);
 unsubscribe();
});
test('Plus recovery preserves explicit route parameter and independently selected date',()=>{
 const {diary}=fixture();
 diary.reconcileRoute(past,today);diary.selectDay(other);
 const before=diary.getSnapshot();
 assert.deepEqual(restoreMainRoute('/today',before),{pathname:'/today',params:{day:past}});
 diary.reconcileRoute(past,today);
 assert.equal(diary.getSnapshot(),before);assert.equal(diaryDayForRoute(before,past,today),other);
 for(const route of ['/insights','/outlook','/library'] as const)assert.equal(restoreMainRoute(route,before),route);
 diary.reset(today);assert.equal(restoreMainRoute('/today',diary.getSnapshot()),'/today');
 assert.equal(diary.getSnapshot().selectedDay,today);
});
test('an intentional changed-day save selects the destination even if it equals the old route param',()=>{
 const {diary,events,router}=fixture();
 diary.reconcileRoute(past,today);diary.selectDay(other);
 completeDiarySave(diary,router,past,true);
 assert.equal(diary.getSnapshot().selectedDay,past);assert.deepEqual(events,[]);
 completeDiarySave(diary,router,other,true);
 assert.equal(diary.getSnapshot().selectedDay,other);assert.deepEqual(events,[]);
});
test('Manual Entry from Logs pops to the existing diary on same or changed day; direct entry navigates',()=>{
 const {diary,events,router}=fixture();diary.selectDay(past);
 const before=diary.getSnapshot();
 completeDiarySave(diary,router,past,true,true);
 assert.equal(diary.getSnapshot(),before);assert.deepEqual(events,['back']);
 completeDiarySave(diary,router,other,true,true);
 assert.equal(diary.getSnapshot().selectedDay,other);assert.deepEqual(events,['back','back']);
 const noBack=fixture(false);
 completeDiarySave(noBack.diary,noBack.router,past,true,true);
 assert.deepEqual(noBack.events,[{pathname:'/today',params:{day:past}}]);
 const nonLogs=fixture();
 completeDiarySave(nonLogs.diary,nonLogs.router,past,false);
 assert.deepEqual(nonLogs.events,[{pathname:'/today',params:{day:past}}]);
 nonLogs.diary.reconcileRoute(past,today);
 assert.equal(nonLogs.diary.getSnapshot().selectedDay,past);
});
test('failed durable save stays retryable with the same ID and no navigation before success',async()=>{
 const {diary,events,router}=fixture();diary.selectDay(past);
 const gate=createSubmissionGate(),entry={id:'stable-log-id',date:past} as LogEntry;
 let stored:LogEntry[]=[];
 await assert.rejects(gate.run(()=>{stored=upsertStoredEntries(stored,[entry]);throw Error('acknowledgment failed');}),/acknowledgment failed/);
 assert.equal(gate.locked,false);assert.deepEqual(events,[]);
 assert.equal(await gate.run(()=>{stored=upsertStoredEntries(stored,[entry]);completeDiarySave(diary,router,past,true);}),true);
 assert.equal(await gate.run(()=>{throw Error('duplicate');}),false);
 assert.equal(stored.length,1);assert.equal(stored[0]?.id,entry.id);assert.deepEqual(events,[]);
});
test('a toast host handoff resumes elapsed entrance or exit instead of replaying it',()=>{
 assert.deepEqual(toastMotionFrame('visible',0,180),{offsetFraction:-1,remainingMs:180});
 assert.deepEqual(toastMotionFrame('visible',90,180),{offsetFraction:-0.125,remainingMs:90});
 assert.deepEqual(toastMotionFrame('visible',600,180),{offsetFraction:0,remainingMs:0});
 assert.deepEqual(toastMotionFrame('exiting',75,150),{offsetFraction:-0.125,remainingMs:75});
 assert.deepEqual(toastMotionFrame('exiting',300,150),{offsetFraction:-1,remainingMs:0});
 assert.deepEqual(toastMotionFrame('visible',0,180,true),{offsetFraction:0,remainingMs:0});
 assert.deepEqual(toastMotionFrame('exiting',0,150,true),{offsetFraction:-1,remainingMs:0});
});
test('native toast owner stays active through close and ignores an older presentation completion',()=>{
 const open=syncToastPresentation({visible:false,session:0,active:false},true);
 const closing=syncToastPresentation(open,false);
 assert.equal(closing.active,true);assert.equal(closing.session,open.session);
 const done=completeToastPresentation(closing,open.session);assert.equal(done.active,false);
 const reopened=syncToastPresentation(closing,true);
 assert.equal(reopened.session,open.session+1);assert.equal(reopened.active,true);
 assert.equal(completeToastPresentation(reopened,open.session),reopened);
 // Native onDismiss may precede the parent visible=false commit.
 const early=completeToastPresentation(open,open.session);
 assert.equal(syncToastPresentation(early,false).active,false);
});
