import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import ts from 'typescript';
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
const paths = git('ls-files').split('\n').filter(Boolean).sort();
const inventory = {
  repository: git('remote','get-url','origin'),
  sha: git('rev-parse','HEAD'),
  branch: git('branch','--show-current'),
  trackedCount: paths.length,
  paths: paths.map(p=>({ path:p, category:p.startsWith('docs/')?'documentation':p.startsWith('.agents/')?'canonical-agent-source':p.startsWith('.claude/')?'generated-agent-adapter':p.startsWith('scripts/')?'validation-script':p.startsWith('.github/')?'ci':'repo-foundation'})),
  status:git('status','--porcelain'),
  hasApp: existsSync('app') || existsSync('src'),
  expoDependency: existsSync('package.json') && Boolean(JSON.parse(readFileSync('package.json','utf8')).dependencies?.expo)
};
// AST-derived review inventory. A JSX Pressable is a *lead*, not proof of a defect.
// The goal is to make unreviewed controls discoverable without silently changing them.
const uiFiles=paths.filter(path=>/^(?:app|src\/ui)\/.*\.tsx?$/.test(path));
const controls=[],parseFailures=[];
const primitives=new Set(['Pressable','AnimatedPressable','MatteAction','GlassControl',
 'Button','Chip','SlidingSelectionFill','FlatSelectionFill']);
for(const file of uiFiles){
 const source=readFileSync(file,'utf8');
 const sf=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,
  file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
 if(sf.parseDiagnostics.length)parseFailures.push(...sf.parseDiagnostics.map(d=>({
  file,line:sf.getLineAndCharacterOfPosition(d.start??0).line+1,message:ts.flattenDiagnosticMessageText(d.messageText,' ')
 })));
 function visit(node){
  if(ts.isJsxOpeningElement(node)||ts.isJsxSelfClosingElement(node)){
   const primitive=node.tagName.getText(sf);
   if(primitives.has(primitive)){
    const props={};
    for(const attr of node.attributes.properties){
     if(ts.isJsxAttribute(attr))props[attr.name.getText(sf)]=attr.initializer?.getText(sf)??true;
    }
    controls.push({file,line:sf.getLineAndCharacterOfPosition(node.getStart(sf)).line+1,
     primitive,hasPress:!!props.onPress||!!props.onLongPress,hasExplicitLabel:!!props.accessibilityLabel||!!props.label,
     role:props.accessibilityRole??null,kind:props.kind??null,
     hasSelectedState:!!props.accessibilityState,hasDisabledState:!!props.disabled,
     hasLongPress:!!props.onLongPress});
   }
  }
  ts.forEachChild(node,visit);
 }
 visit(sf);
}
const byPrimitive=Object.fromEntries([...primitives].map(name=>[name,controls.filter(c=>c.primitive===name).length]));
const unclassified=controls.filter(c=>(c.primitive==='Pressable'||c.primitive==='AnimatedPressable')&&c.hasPress);
const needsLabelReview=unclassified.filter(c=>!c.hasExplicitLabel);
const legacyOpacityOwners=uiFiles.filter(file=>/pressFeedback\s*\(/.test(readFileSync(file,'utf8')));
const sourceGuardFailures=[];
for(const file of ['src/ui/kit.tsx','src/ui/FormDropdowns.tsx','src/ui/WidgetManager.tsx']){
 if(legacyOpacityOwners.includes(file))sourceGuardFailures.push(file+': legacy opacity feedback on migrated matte controls');
}
if(!readFileSync('src/ui/Disclosure.tsx','utf8').includes('animationOwnsHeight'))
 sourceGuardFailures.push('Disclosure must preserve natural initial expanded height');
if(!readFileSync('src/ui/TrendChart.tsx','utf8').includes('backgroundColor:selected?flatSelectionColor'))
 sourceGuardFailures.push('TrendChart selected interval must use canonical neutral selection');
const uiControlAudit={
 sourceFileCount:uiFiles.length,controlCount:controls.length,byPrimitive,
 directGestureControls:unclassified,withoutExplicitLabelNeedsSemanticReview:needsLabelReview,
 legacyOpacityOwners,parseFailures,sourceGuardFailures,
 status:'SOURCE REVIEW INVENTORY ONLY — runtime accessibility, press states and visual contrast NOT TESTED'
};
inventory.uiControlAudit=uiControlAudit;
if(process.argv.includes('--json'))console.log(JSON.stringify(inventory,null,2));
else console.log('HEAD '+inventory.sha+' branch '+inventory.branch+
 '\nTracked files '+inventory.trackedCount+'\nApp source present: '+inventory.hasApp+
 '\nWorking tree: '+(inventory.status||'clean')+
 '\nJSX controls '+controls.length+'; unclassified gesture Pressables '+unclassified.length+
 '; label review '+needsLabelReview.length+'; parser failures '+parseFailures.length+
 '; source guard failures '+sourceGuardFailures.length+
 '\nReview --json for file:line + role ownership (no executed UI tests).\n'+paths.join('\n'));
if(parseFailures.length||sourceGuardFailures.length)process.exitCode=1;
