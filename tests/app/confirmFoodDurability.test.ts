import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(path:string)=>readFileSync(path,'utf8');

test('Confirm Food writes one durable batch before closing the review',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 const save=log.slice(log.indexOf('const save=()=>{'),log.indexOf('const reviewVisible='));
 assert.match(save,/const changes=items\.map\(/);
 assert.match(save,/portion:portionSnapshot\(portions\[i\]!\)/);
 assert.match(save,/await updateEntries\(changes\);\s*if\(saveGate\.current!==gate\)return;\s*showToast\('success',[^\n]*\);\s*cancelSearchSpeech\(\);closeReview\(day\);/);
 assert.doesNotMatch(save,/\baddEntr(?:y|ies)\(/);
 const store=read('src/data/demo.tsx');
 assert.match(store,/updateEntries:entries=>saveEditedEntries\(entries\)/);
 assert.match(store,/return writer\.commit\(current=>\(\{\.\.\.current,entries:upsertStoredEntries\(current\.entries,changes\)\}\)\)/);
 assert.match(store,/write:snapshot=>AsyncStorage\.setItem\(KEY,JSON\.stringify\(snapshot\)\)/);
 assert.doesNotMatch(store,/JSON\.stringify\(state\)|saveChain/);
});

test('Confirm Food cannot be dismissed or submitted again while writing, and exposes a retry error',()=>{
 const log=read('src/ui/LoggingModal.tsx'), modal=read('src/ui/ModalPresentation.tsx');
 assert.match(log,/setSavePending\(true\)/);
 assert.match(log,/dismissDisabled=\{savePending\}/);
 assert.match(log,/confirmDisabled=\{reviewInvalid\|\|savePending\}/);
 assert.match(log,/saveError!==''&&<Text accessibilityRole="alert"/);
 assert.match(modal,/interactiveDismissDisabled\(hasChanges\|\|dismissDisabled\)/);
 assert.match(modal,/if\(dismissDisabled\)return;/);
});
