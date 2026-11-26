const {getDefaultConfig}=require('expo/metro-config');
const config=getDefaultConfig(__dirname);
if(!config.resolver.assetExts.includes('db'))config.resolver.assetExts.push('db');
if(!config.resolver.sourceExts.includes('mjs'))config.resolver.sourceExts.push('mjs');
module.exports=config;
