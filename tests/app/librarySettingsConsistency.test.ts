import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {groupedRowLabel} from '../../src/ui/groupedRowLabel';
const src=(p:string)=>readFileSync(p,'utf8');

test('Library uses the approved inline grouped empty state under Recently Added',()=>{
 const home=src('app/(main)/library.tsx');
 assert.match(home,/Recently Added/);
 assert.match(home,/<ListEmptyRow message="Your creations will appear here after you add them\."\/>/);
 assert.doesNotMatch(home,/paddingHorizontal:16,paddingVertical:20/);
});

test('Library create action describes the item, not the current empty search headline',()=>{
 const detail=src('app/library/[category].tsx'),list=src('src/ui/SharedList.tsx');
 assert.match(detail,/const createLabel=kind==='Foods'\?'Create food':kind==='Recipes'\?'Create recipe':'Create meal'/);
 assert.match(detail,/createLabel=\{createLabel\}/);
 assert.match(list,/<MatteAction label=\{createLabel\}\s+kind="accent"/);
 assert.doesNotMatch(list,/title\.replace\(\/\^No/);
});

test('native and shared grouped rows expose the same title and subtitle to accessibility',()=>{
 const native=src('src/ui/NativeGroupedList.ios.tsx'), list=src('src/ui/SharedList.tsx');
 assert.match(native,/accessibilityLabel\(groupedRowLabel\(row\.title,row\.subtitle\)\)/);
 assert.match(list,/<MatteAction grouped label=\{groupedRowLabel\(label,subtitle\)\}/);
});

test('Settings detail back preview identifies Settings, not the former More label',()=>{
 const settings=src('src/ui/SettingsPage.tsx');
 assert.match(settings,/onBack=\{returnToMore\} backPreviewLabel="Settings"/);
 assert.doesNotMatch(settings,/backPreviewLabel="More"/);
});

test('grouped labels retain detail only when a meaningful subtitle exists',()=>{
 assert.equal(groupedRowLabel('Foods','0 saved'),'Foods, 0 saved');
 assert.equal(groupedRowLabel('Notifications'),'Notifications');
 assert.equal(groupedRowLabel('Settings','   '),'Settings');
});
