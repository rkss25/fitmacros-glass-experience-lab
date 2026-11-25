import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {duplicateImportBindings} from '../scripts/sourceImportBindings.mjs';

const parse=source=>ts.createSourceFile('fixture.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const names=source=>duplicateImportBindings(parse(source)).map(node=>node.text);
test('Metro duplicate Section binding escapes parseDiagnostics but not the import gate',()=>{
 const broken="import {Host,List,Section,HStack,Spacer,RNHostView} from '@expo/ui/swift-ui';\nimport {widgetMetricGroups as sections,type WidgetMetricGroup as Section} from '../domain/nutrientGroups';\nconst groups:Section[]=[]; const node=<Section/>;";
 assert.deepEqual(parse(broken).parseDiagnostics,[]);
 assert.deepEqual(names(broken),['Section']);
 const corrected=broken.replace('WidgetMetricGroup as Section','WidgetMetricGroup').replace('groups:Section[]','groups:WidgetMetricGroup[]');
 assert.deepEqual(parse(corrected).parseDiagnostics,[]);
 assert.deepEqual(names(corrected),[]);
});
test('default, namespace and type imports share the local binding namespace',()=>{
 assert.deepEqual(names("import Foo from 'a'; import * as Foo from 'b';"),['Foo']);
 assert.deepEqual(names("import {X as A} from 'a'; import type {X as B} from 'b'; import 'c';"),[]);
 assert.deepEqual(names("import type {T} from 'a'; import {T} from 'b';"),['T']);
});
test('actual WidgetManager retains distinct imports and native reorder',()=>{
 const source=readFileSync('src/ui/WidgetManager.tsx','utf8');
 assert.deepEqual(parse(source).parseDiagnostics,[]);
 assert.deepEqual(names(source),[]);
 assert.match(source,/groups:WidgetMetricGroup\[\]/);
 assert.match(source,/<Section header=/);
 assert.match(source,/<List.ForEach data=\{movable\}/);
 assert.doesNotMatch(source,/WidgetMetricGroup as Section/);
});
