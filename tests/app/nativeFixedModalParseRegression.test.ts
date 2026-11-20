import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

/** Real compiler parse gate: text matching alone did not catch a comment
 * consuming NativeFixedModal's declaration and stray duplicated JSX tail. */
test('native fixed modal TSX parses and has one intact function boundary',()=>{
 const source=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 const syntax=ts.createSourceFile('ModalPresentation.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const errors=syntax.parseDiagnostics.map(d=>ts.flattenDiagnosticMessageText(d.messageText,' '));
 assert.deepEqual(errors,[],'Metro must receive grammatically valid TSX');
 assert.equal((source.match(/^function NativeFixedModal\(/gm)||[]).length,1);
 assert.match(source,/\* Neither PanResponder nor guessed iPhone corner radii drive this presenter\.\n \*\/\nfunction NativeFixedModal\(/);
 assert.doesNotMatch(source,/guessed ifunction NativeFixedModal/);
 assert.doesNotMatch(source,/\n\}\n\nw>\n[\s\S]*?\/\*\* One semantic FixedModal API/);
 const region=source.slice(source.indexOf('function NativeFixedModal('),source.indexOf('/** One semantic FixedModal API'));
 assert.equal((region.match(/<BottomSheet isPresented=\{visible\}/g)||[]).length,1);
 assert.equal((region.match(/<\/BottomSheet>/g)||[]).length,1);
 assert.equal((region.match(/<\/RNHostView>/g)||[]).length,1);
 assert.match(region,/<EdgeBlur edge="top" height=\{scrollChrome\.fadeBottom\}/);
 assert.match(region,/glassHeight=\{headerHeight\}/);
});

test('iOS doctor checks TSX syntax rather than source tokens alone',()=>{
 const doctor=readFileSync('scripts/verify-ios-only-source.mjs','utf8');
 assert.match(doctor,/ts\.createSourceFile\(path,/);
 assert.match(doctor,/syntax\.parseDiagnostics/);
 assert.match(doctor,/for\(const dir of \['app','src','modules'\]\)/);
 const broken=ts.createSourceFile('broken.tsx','/** unclosed comment\nfunction Broken(){return <View/>}',ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 assert.ok(broken.parseDiagnostics.length>0,'A swallowed declaration must trigger the doctor');
});
