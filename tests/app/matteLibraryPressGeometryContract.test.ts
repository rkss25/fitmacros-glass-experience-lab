import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('the shared MatteAction paints rounded opt-in row feedback across consumers',()=>{
 const source=readFileSync('src/ui/MatteAction.tsx','utf8');
 const library=readFileSync('app/(main)/library.tsx','utf8');
 assert.match(source,/kind==='row'&&feedback==='darken'\?\{borderRadius:radii\.field,overflow:'hidden'\}/);
 assert.match(library,/<MatteAction key=\{kind\} kind="row" feedback="darken"/);
 assert.doesNotMatch(library,/<Pressable/);
});
