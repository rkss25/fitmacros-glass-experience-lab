import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('Library uses the approved Foods, Recipes and Meals icons without duplicating mappings',()=>{
 const library=src('app/(main)/library.tsx');
 assert.match(library,/import \{Apple,CookingPot,UtensilsCrossed\} from 'lucide-react-native'/);
 assert.match(library,/const categoryIcon=\{Foods:Apple,Recipes:CookingPot,Meals:UtensilsCrossed\}/);
 assert.doesNotMatch(library,/BookOpen|NotebookPen|Foods:Carrot/);
 assert.match(library,/const Icon=categoryIcon\[kind\]/);
 assert.match(library,/<ListRow key=\{kind\} index=\{index\}/);
 assert.match(src('src/ui/SharedList.tsx'),/size=\{23\} color=\{iconColor\?\?colors.accent\}/);
});

test('all vitamin and mineral metric glyph consumers share the approved Pill and Atom roles',()=>{
 const glyph=src('src/ui/MetricGlyph.tsx');
 assert.match(glyph,/import \{Atom,Beer,Candy,Carrot,Coffee,Droplet,Layers,Leaf,Pill,Trophy,UtensilsCrossed,Weight\}/);
 assert.match(glyph,/metric\.startsWith\('vitamin_'\)\?Pill:/);
 assert.match(glyph,/\['calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','selenium','copper'\]\.includes\(metric\)\?Atom:/);
 assert.doesNotMatch(glyph,/\bApple\b|\bMountain\b|\bGem\b/);
 assert.match(glyph,/backgroundColor:metricColor\(metric\)/);
 assert.match(glyph,/<Icon size=\{size\} strokeWidth=\{2\.2\} color=\{metricColor\(metric\)\}\/>/);
});

test('FloatingModal uses the existing centered key and keeps approved role-specific motion',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const shared=src('src/ui/interactionMotion.ts');
 assert.match(shared,/centered:\{enterY:12,enterScale:\.97,enterMs:145/);
 assert.match(modal,/open\?transitions\.floating\.anchored:transitions\.floating\.centered/);
 assert.doesNotMatch(modal,/transitions\.floating\.center\b/);
 assert.match(modal,/floatingPreset\.translateSpring/);
 assert.match(modal,/floatingPreset\.exitMs/);
 assert.match(modal,/duration:reduceMotion\?0:transitions\.fixed\.enterMs/);
 assert.match(modal,/duration:reduceMotion\?0:transitions\.fixed\.exitMs/);
});
