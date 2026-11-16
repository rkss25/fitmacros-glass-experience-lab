import {existsSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const pkg=JSON.parse(readFileSync('package.json','utf8'));
const app=JSON.parse(readFileSync('app.json','utf8')).expo;
if(!existsSync('app')||!existsSync('src'))throw new Error('Expo app source is missing');
for(const dep of ['expo','expo-router','react-native','@expo/ui'])
 if(!pkg.dependencies?.[dep])throw new Error('Missing iOS runtime dependency: '+dep);
if(JSON.stringify(app.platforms)!==JSON.stringify(['ios']))
 throw new Error('Lab must target only iOS');
for(const name of ['lint','typecheck','test:app','expo:deps:check']){
 if(!pkg.scripts?.[name])throw new Error('Missing iOS app source gate: '+name);
 console.log('Running '+name);
 execFileSync('npm',['run',name],{stdio:'inherit'});
}
console.log('PASS Expo iOS SOURCE gates. CocoaPods, Xcode, installed iPhone app and native visual QA NOT TESTED here.');
