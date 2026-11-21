import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {barcodeOutsideDimPath} from '../../src/ui/barcodeScanMaskGeometry';

test('barcode mask preserves existing guide dimensions with a transparent rounded window',()=>{
 const path=barcodeOutsideDimPath(400,800);
 assert.match(path,/^M 0 0 H 400 V 800 H 0 Z M /);
 assert.match(path,/M 74 280 H 326/);
 assert.match(path,/A 26 26 0 0 1 352 306/);
 assert.match(path,/V 462 A 26 26 0 0 1 326 488/);
 assert.equal((path.match(/A 26 26/g)||[]).length,4);
 assert.equal(barcodeOutsideDimPath(0,800),'');
 assert.equal(barcodeOutsideDimPath(400,Number.NaN),'');
 assert.match(barcodeOutsideDimPath(40,60),/A 7\.8/);
});
test('mask stays in barcode, behind native-glass controls, and scanning remains unblocked',()=>{
 const chrome=readFileSync('src/ui/CameraChrome.tsx','utf8');
 const capture=readFileSync('src/ui/CameraCapture.tsx','utf8');
 const selector=readFileSync('src/ui/CameraModeSelector.ios.tsx','utf8');
 const native=readFileSync('modules/fitmacros-camera-selector/ios/FitmacrosCameraSelectorModule.swift','utf8');
 const mask=chrome.indexOf('testID="camera-barcode-guide"');
 assert.ok(mask>0&&mask<chrome.indexOf('<GlassControl label="Close camera"'));
 assert.ok(mask<chrome.indexOf('testID="camera-mode-selector"'));
 assert.match(chrome,/!photo&&viewport\.width>0&&viewport\.height>0/);
 assert.match(chrome,/fill="#000000" fillOpacity=\{0\.55\} fillRule="evenodd"/);
 assert.match(chrome,/pointerEvents="none"/);
 assert.doesNotMatch(chrome,/backgroundColor:'rgba\(255,255,255,\.26\)'/);
 assert.equal((capture.match(/<CameraView /g)||[]).length,1);
 assert.match(capture,/onBarcodeScanned=\{mode==='barcode'&&!scanned\?/);
 assert.match(selector,/testID="camera-mode-native-fill-holder" pointerEvents="none"/);
 assert.match(selector,/if\(value!==mode\)onModeChange\(value\)/);
 assert.match(native,/UIAccessibility\.isReduceMotionEnabled/);
 assert.doesNotMatch(native,/fill\.layer\.cornerRadius = 27/);
 assert.match(native,/fill\.layer\.masksToBounds = true/);
});
