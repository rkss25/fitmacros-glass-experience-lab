import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('Library, More and Settings share straight-divider list rows, never rounded item pills',()=>{
 const shared=source('src/ui/SharedList.tsx');
 const matte=source('src/ui/MatteAction.tsx');
 const library=source('app/(main)/library.tsx');
 const pages=source('app/pages.tsx');
 const settings=source('src/ui/SettingsPage.tsx');
 const more=source('src/ui/MoreSheetContent.tsx');
 assert.match(shared,/return <MatteAction grouped/);
 assert.match(shared,/borderTopWidth:index===0\?0:1/);
 assert.match(shared,/borderRadius:radii\.panel,overflow:'hidden'/);
 assert.match(shared,/fontSize:16,fontWeight:'400'/);
 assert.match(matte,/grouped&&\{borderRadius:0,overflow:'hidden'\}/);
 assert.match(library,/<ListGroup>/);
 assert.match(pages,/<ListSection/);
 assert.match(more,/<ListSection/);
 assert.match(settings,/return <ListRow/);
 assert.doesNotMatch(settings,/borderRadius:radii\.row/);
});

test('grouped pressed feedback animates one opacity layer over a stable surface',()=>{
 const matte=source('src/ui/MatteAction.tsx');
 const hook=source('src/ui/useMattePress.ts');
 assert.match(matte,/rowOverlay=grouped&&feedback!=='none'/);
 assert.match(matte,/backgroundColor:indicatorSize\?'transparent':rowOverlay\?rest:color/);
 assert.match(matte,/backgroundColor:pressed,opacity:tone/);
 assert.match(matte,/useMattePress\(150,rest,pressed,pressMode,false\)/);
 assert.doesNotMatch(matte,/const selectedFill=/);
 assert.match(hook,/return \{color,tone,trigger,release,cancel,runAction\}/);
 assert.match(hook,/Math.max\(0,minimumMs-\(Date.now\(\)-pressedAt.current\)\)/);
 assert.doesNotMatch(hook,/Platform.OS==='ios'\?60:minimumMs/);
});