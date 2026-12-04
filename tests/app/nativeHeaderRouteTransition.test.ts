import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(file:string)=>readFileSync(file,'utf8');

test('main tab headers retain the two native glass hosts and immediately gate outgoing actions',()=>{
 const header=read('src/ui/NativeAdaptiveHeader.ios.tsx');
 const main=header.slice(header.indexOf(' if(persistentGroupItems'),header.indexOf(' return <View pointerEvents="box-none"',header.indexOf(' </Host>\n  </View>;\n }')));
 assert.match(main,/<Host pointerEvents=\{hasGroup\?'auto':'none'\}/);
 assert.match(main,/right:SIZE\+SEPARATION,width:leadingWidth,height:SIZE/);
 assert.match(main,/<Host style=\{\{width:SIZE,height:SIZE\}\}>/);
 assert.match(main,/opacity\(hasGroup\?1:0\)/);
 assert.match(main,/disabled\(!hasGroup\),accessibilityHidden\(!hasGroup\)/);
 assert.match(main,/persistentGroupItems\.map\(item=>hasGroup\?control\(item\):/);
 assert.equal((main.match(/!reduceMotion\?\[animation/g)??[]).length,2);
 assert.doesNotMatch(main,/setTimeout|new Animated|matchContents|delay:/);
 const shell=read('src/ui/Shell.tsx');
 assert.match(shell,/latestHeaderPath\.current===pathname&&actions\.includes/);
});

test('main header assets are native template vectors matching the shared icon dimensions',()=>{
 const header=read('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(header,/<Image assetName=\{asset\} size=\{HEADER_ACTION_ICON_SIZE\}/);
 for(const asset of ['Share','Settings','Ellipsis','Pen','Settings2','SquarePen']){
  const name='FMHeader'+asset;
  assert.ok(header.includes("'"+name+"'"));
  const dir='ios/fitmacrosLab/Images.xcassets/'+name+'.imageset/';
  const contents=JSON.parse(read(dir+'Contents.json'));
  assert.equal(contents.images[0].filename,name+'.svg');
  assert.equal(contents.properties['template-rendering-intent'],'template');
  assert.match(read(dir+name+'.svg'),/width="22" height="22"[\s\S]+stroke-width="2\.35"/);
 }
});
