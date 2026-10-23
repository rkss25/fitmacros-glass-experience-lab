import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {glassRimPaths} from '../../src/ui/glassRimGeometry';

test('edge rim has separate top, bottom and fading corner paths only',()=>{
 const paths=glassRimPaths(146,52,30);
 assert.ok(paths);
 assert.equal(Object.keys(paths).length,7);
 assert.equal(paths.top,'M 26 0.85 H 120');
 assert.equal(paths.bottom,'M 26 51.15 H 120');
 assert.match(paths.topLeft,/^M 0\.85 26 A 25\.15 25\.15 0 0 1/);
 assert.match(paths.bottomRight,/^M 120 51\.15 A 25\.15 25\.15 0 0 0/);
 for(const path of [paths.top,paths.bottom,paths.topLeft,paths.topRight,paths.bottomLeft,paths.bottomRight]){
  assert.doesNotMatch(path,/\bZ\b/,'there must be no closed continuous ring');
 }
});

test('rim geometry adapts to small buttons and large navigation without crossing corners',()=>{
 const circle=glassRimPaths(44,44,22);
 assert.ok(circle);
 assert.equal(circle.corner,22);
 assert.equal(circle.top,'M 22 0.85 H 22');
 const nav=glassRimPaths(340,65,35);
 assert.ok(nav);
 assert.equal(nav.corner,32.5);
 assert.equal(nav.top,'M 32.5 0.85 H 307.5');
 assert.equal(glassRimPaths(0,44,22),null);
 assert.equal(glassRimPaths(40,0,22),null);
 assert.equal(glassRimPaths(40,40,Number.NaN),null);
});

test('all fallback glass shares six hairlines and a centered halo; genuine iOS glass is not overdrawn',()=>{
 const src=readFileSync('src/ui/GlassSurface.tsx','utf8');
 assert.match(src,/useId\(\)/);
 assert.match(src,/const rimStrength=/);
 assert.match(src,/!reduced&&<ReflectiveRim/);
 assert.match(src,/strokeWidth=\{\.8\}/);
 assert.match(src,/strokeWidth=\{\.7\}/);
 assert.match(src,/webGlassHalo='0 0 2\.5px/);
 assert.match(src,/shadowOffset:\{width:0,height:0\}/);
 assert.match(src,/if\(canNativeGlass&&!reduced\)/);
 assert.doesNotMatch(src,/variant!=='selection'&&<ReflectiveRim/);
 const shell=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(shell,/!nativeActionGlass\?glassHaloStyle\(\):null/);
});

test('neutral reflective glass uses single bright optical rims while the approved accent path stays protected',()=>{
 const src=readFileSync('src/ui/GlassSurface.tsx','utf8');
 assert.match(src,/const topEdgeId='glass-neutral-top-'/);
 assert.match(src,/tone==='accent'&&<Path d=\{paths\.top\}/);
 assert.match(src,/tone==='accent'&&<Path d=\{paths\.bottom\}/);
 assert.match(src,/stroke=\{tone==='accent'\?highlight:'url\(#'\+topEdgeId\+'\)'\}/);
 assert.match(src,/variant==='solidAccent'\?'accent':'neutral'/);
 const motionSrc=readFileSync('src/ui/interactionMotion.ts','utf8');
 assert.doesNotMatch(motionSrc,/transform:\[\{scale:/);
 assert.match(motionSrc,/opacity:pressed\?/);
 const cards=readFileSync('src/ui/tokens.ts','utf8');
 assert.match(cards,/cardFill='#FBFCFD'/);
 assert.match(cards,/flatTrackFill='#F6F7F8'/);
});
