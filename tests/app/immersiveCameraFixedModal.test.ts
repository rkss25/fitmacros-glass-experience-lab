import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('iOS Quick Search camera is the existing native FixedModal with immersive content',()=>{
 const host=src('src/ui/FullscreenCamera.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 const provider=src('src/ui/LoggingModal.tsx');
 const native=modal.slice(modal.indexOf('function NativeFixedModal('),modal.indexOf('/** One semantic FixedModal API'));
 assert.match(host,/import \{FixedModal,useFixedModalRetention\} from '\.\/ModalPresentation'/);
 assert.match(host,/if\(Platform\.OS==='ios'\)return <FixedModal visible=\{visible\} title="Camera"/);
 assert.match(host,/immersive scrollContent=\{false\} testID="camera-fixed-modal"/);
 assert.match(host,/cameraRetention\.onDismissComplete\(\);onDismiss\?\.\(\)/);
 assert.match(host,/cameraRetention\.value\?<CameraCapture mode=\{mode\} immersive/);
 assert.match(host,/return <Modal visible=\{visible\} transparent=\{false\}/);
 assert.match(modal,/immersive\?:boolean/);
 assert.match(native,/contentHeightHint,immersive=false\}:FixedProps/);
 assert.match(native,/\{immersive\?<View testID=\{testID\?\?'fixed-modal-immersive'\}/);
 assert.match(native,/<BottomSheet isPresented=\{visible\}/);
 assert.match(native,/presentationDetents\(\[\{height:Math\.round\(sheetHeight\)\}\]\)/);
 assert.match(native,/presentationBackground\(fixedModalFill\)/);
 assert.match(native,/interactiveDismissDisabled\(hasChanges\)/);
 assert.equal((native.match(/<RNHostView>/g)||[]).length,1);
 assert.equal((native.match(/<\/RNHostView>/g)||[]).length,1);
 assert.equal((native.match(/<BottomSheet isPresented=/g)||[]).length,1);
 assert.match(native,/scrollContent\?<ScrollView/);
 assert.match(native,/testID="fixed-modal-header"/);
 assert.match(provider,/<FullscreenCamera visible=\{open&&\(screen==='photo'\|\|screen==='barcode'\)/);
 assert.match(provider,/onBarcode=\{code=>\{setBarcode\(code\);const found=findByBarcode\(allFoods,code\)/);
 assert.match(provider,/onPhoto=\{\(\)=>setMessage\('Photo captured\. AI image nutrition analysis is not connected/);
});

test('camera chrome follows photo and barcode reference modes without inventing an AI allowance',()=>{
 const chrome=src('src/ui/CameraChrome.tsx');
 const capture=src('src/ui/CameraCapture.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(chrome,/photo\?'Snap Your Meal':'Searching for Barcode\.\.\.'/);
 assert.match(chrome,/<GlassControl label="Close camera" onPress=\{onClose\} colorSchemeOverride="light"/);
 assert.match(chrome,/accessibilityLabel=\{torch\?'Turn flash off':'Turn flash on'\}/);
 assert.match(chrome,/accessibilityLabel="Choose photo from gallery"/);
 assert.match(chrome,/testID="camera-meal-shutter"/);
 assert.match(chrome,/position:'absolute',top:12,left:14,right:14/);
 assert.match(chrome,/position:'absolute',bottom:122,alignSelf:'center'/);
 assert.match(chrome,/style=\{\{width:80,height:80,borderRadius:40\}\}/);
 assert.match(chrome,/<GlassControl testID="camera-meal-shutter" colorSchemeOverride="light"/);
 assert.match(chrome,/height:'26%',top:'35%',alignSelf:'center'/);
 assert.match(chrome,/bottom:30,alignSelf:'center'/);
 assert.match(chrome,/width:'70%',minWidth:250,maxWidth:360,height:50/);

 assert.match(chrome,/testID="camera-barcode-guide"/);
 assert.match(chrome,/backgroundColor:'rgba\(255,255,255,\.26\)'/);
 assert.match(chrome,/testID="camera-mode-selector"/);
 assert.match(chrome,/<CameraModeSelector mode=\{mode\} onModeChange=\{onModeChange\}/);
 assert.match(src('src/ui/CameraModeSelector.tsx'),/backgroundColor:active\?'#FFFFFF':'transparent'/);
 assert.match(src('src/ui/CameraModeSelector.ios.tsx'),/pickerStyle\('segmented'\)/);
 assert.match(chrome,/colorSchemeOverride="light"/);
 assert.match(chrome,/colorSchemeOverride="dark"/);
 assert.match(glass,/colorScheme=\{colorSchemeOverride\?\?\(isDark\?'dark':'light'\)\}/);
 assert.doesNotMatch(chrome,/7 FREE USAGES|remaining credits|usageBalance|AI estimation ready/i);
 assert.equal((capture.match(/<CameraView /g)||[]).length,1,'one real camera preview is reused for both modes');
 assert.match(capture,/if\(immersive\)return <View testID="camera-immersive-capture"/);
 assert.match(capture,/<View style=\{\{flex:1,minHeight:0\}\}>\{cameraPreview\}<\/View>/);
 assert.match(capture,/return <View style=\{\{flex:1,gap:10\}\}>/);
});

test('camera capabilities and safety guards survive the visual migration',()=>{
 const capture=src('src/ui/CameraCapture.tsx');
 const chrome=src('src/ui/CameraChrome.tsx');
 const provider=src('src/ui/LoggingModal.tsx');
 assert.match(capture,/useCameraPermissions\(\)/);
 assert.match(capture,/AppState\.addEventListener\('change'/);
 assert.match(capture,/const capturePending=useRef\(false\),galleryPending=useRef\(false\),systemCameraPending=useRef\(false\)/);
 assert.match(capture,/invalidateSession\(\)/);
 assert.match(capture,/onCameraReady=\{\(\)=>\{setReady\(true\);setCameraError\(''\);\}\}/);
 assert.match(capture,/takePictureAsync\(\{quality:\.82\}\)/);
 assert.match(capture,/onBarcodeScanned=\{mode==='barcode'&&!scanned\?/);
 assert.match(capture,/barcodeTypes:\['ean13','ean8','upc_a','upc_e'\]/);
 assert.match(capture,/enableTorch=\{torch\}/);
 assert.match(capture,/chooseFoodPhotoFromLibrary\(\)/);
 assert.match(capture,/ImagePicker\.launchCameraAsync/);
 assert.match(capture,/onManualBarcode=\{\(\)=>setManualEntryOpen\(true\)\}/);
 assert.match(capture,/testID="camera-manual-barcode"/);
 assert.match(capture,/testID="camera-scan-again"/);
 assert.match(capture,/setFacing\(v=>v==='back'\?'front':'back'\)/);
 assert.match(chrome,/onLongPress=\{onFlip\}/);
 assert.match(chrome,/onLongPress=\{onSystemCamera\}/);
 assert.match(provider,/const closeCameraTo=\(next:Source\)=>\{/);
 assert.match(provider,/if\(nativeIos&&cameraPhase==='closing'\)/);
 assert.match(provider,/if\(found\)select\(found,true\)/);
});

test('immersive camera never changes the rest of native FixedModal, Quick Search or ordinary camera presentation',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const camera=src('src/ui/FullscreenCamera.tsx');
 const provider=src('src/ui/LoggingModal.tsx');
 const surface=src('src/ui/GlassSurface.tsx');
 assert.match(modal,/\{immersive\?<View testID=\{testID\?\?'fixed-modal-immersive'\} style=\{\{flex:1,backgroundColor:'#08090B'\}\}>\{children\}<\/View>:/);
 assert.match(modal,/<View testID=\{testID\?\?'fixed-modal'\} style=\{\{flex:1,backgroundColor:fixedModalFill\}\}>/);
 assert.match(modal,/return Platform\.OS==='ios'\?<NativeFixedModal \{\.\.\.props\}\/>:<LegacyFixedModal \{\.\.\.props\}\/>/);
 assert.match(camera,/presentationStyle="fullScreen"/);
 assert.match(provider,/onBarcodeLookup=\{\(\)=>/);
 assert.match(provider,/<GlassInteractionGroup spacing=\{spacing\.md\} testID="quick-add-dock"/);
 assert.match(provider,/quickSearchInputGeometry\(event\.nativeEvent\.lines\)/);
 assert.match(provider,/taskDockEmptySearchClearance/);
 assert.match(surface,/export function GlassInteractionGroup/);
 assert.doesNotMatch(src('src/ui/CameraChrome.tsx'),/setTimeout|Animated\.|PanResponder|<Modal|<BottomSheet/);
});
