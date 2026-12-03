import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

function parseErrors(source:string,fileName:string){
 return (ts.transpileModule(source,{fileName,reportDiagnostics:true,
  compilerOptions:{jsx:ts.JsxEmit.ReactJSX}}).diagnostics??[])
  .filter(item=>item.category===ts.DiagnosticCategory.Error)
  .map(item=>ts.flattenDiagnosticMessageText(item.messageText,' '));
}

/** Real compiler parse gate: text matching alone did not catch a comment
 * consuming NativeFixedModal's declaration and stray duplicated JSX tail. */
test('native fixed modal TSX parses and has one intact function boundary',()=>{
 const source=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 const errors=parseErrors(source,'ModalPresentation.tsx');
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
 const broken=parseErrors('/** unclosed comment\nfunction Broken(){return <View/>}','broken.tsx');
 assert.ok(broken.length>0,'A swallowed declaration must trigger the doctor');
});
