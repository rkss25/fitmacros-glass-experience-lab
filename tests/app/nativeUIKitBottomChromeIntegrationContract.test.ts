import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=(p:string)=>readFileSync(p,'utf8');

test('compact iOS chrome is a real UIKit four-tab bar beside native tinted glass Plus',()=>{
 const swift=read('modules/fitmacros-bottom-chrome/ios/FitmacrosBottomChromeModule.swift');
 assert.match(swift,/private let tabBar = UITabBar\(\)/);
 assert.match(swift,/private let logButton = UIButton\(type: \.system\)/);
 assert.match(swift,/UIButton\.Configuration\.prominentGlass\(\)/);
 assert.match(swift,/configuration\.baseBackgroundColor = color/);
 assert.match(swift,/tabBar\.items = titles\.enumerated\(\)\.map/);
 assert.match(swift,/let gap: CGFloat = 10/);
 assert.match(swift,/let buttonSize: CGFloat = 64/);
 assert.match(swift,/tabBar\.frame = CGRect\(x: horizontalInset, y: y, width: barWidth, height: buttonSize\)/);
 assert.match(swift,/logButton\.frame = CGRect\(x: bounds\.width - horizontalInset - buttonSize/);
 assert.match(swift,/override func point\(inside point: CGPoint, with event: UIEvent\?\) -> Bool/);
 assert.doesNotMatch(swift,/UITabBarController\(|object_setClass|method_exchangeImplementations|swizzle|UIHostingController|SwiftUI/);
});
test('underlying four native routes stay authoritative and native view links only after Pods rebuild',()=>{
 const layout=read('app/(main)/_layout.ios.tsx');
 const host=read('src/ui/NativeDetachedLogAction.ios.tsx');
 const fallback=read('src/ui/NativeDetachedLogAction.tsx');
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.match(layout,/hidden=\{nativeChrome\}/);
 assert.match(layout,/hasNativeCompactBottomChrome&&width<600/);
 assert.match(host,/requireOptionalNativeModule\('FitmacrosBottomChrome'\)/);
 assert.match(host,/requireNativeView<Props>\('FitmacrosBottomChrome','BottomChrome'\)/);
 assert.match(host,/if\(hasNativeCompactBottomChrome&&width<600&&NativeBottomChrome\)/);
 assert.match(host,/const route=destinations\[event.nativeEvent.index\]/);
 assert.match(host,/if\(route&&route!==pathname\)router.replace\(route\)/);
 assert.match(host,/onLogFood=\{\(\)=>logging.open\(\)\}/);
 assert.match(host,/selectedIndex<0\|\|logging.isOpen\|\|keyboardVisible/);
 assert.match(fallback,/return null/);
 assert.ok(!existsSync('app/(main)/log-food-action.tsx'));
 assert.match(read('app/(main)/_layout.tsx'),/return <Slot\/>/);
});
test('local Expo module and exact native Lucide glyphs are packaged by public autolinking',()=>{
 const config=JSON.parse(read('modules/fitmacros-bottom-chrome/expo-module.config.json'));
 assert.deepEqual(config.platforms,['ios']);
 assert.deepEqual(config.ios.modules,['FitmacrosBottomChromeModule']);
 assert.match(read('modules/fitmacros-bottom-chrome/ios/FitmacrosBottomChrome.podspec'),/s\.dependency 'ExpoModulesCore'/);
 const items=[['FmTabLogs','notebook-pen'],['FmTabInsights','bar-chart-3'],
  ['FmTabLibrary','book-open'],['FmTabSimulator','file-sliders']] as const;
 for(const [asset,original] of items){
  const base='ios/fitmacrosLab/Images.xcassets/'+asset+'.imageset/';
  const content=JSON.parse(read(base+'Contents.json'));
  assert.equal(content.images.length,3);
  for(const [index,suffix] of ['', '@2x','@3x'].entries()){
   const native=readFileSync(base+original+suffix+'.png');
   const shared=readFileSync('assets/nav/'+original+suffix+'.png');
   assert.equal(createHash('sha1').update(native).digest('hex'),
    createHash('sha1').update(shared).digest('hex'));
   assert.equal(content.images[index].scale,['1x','2x','3x'][index]);
  }
 }
});
