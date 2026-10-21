// Desktop-specific coach workspace is intentionally web-only. Tablet/native remain mobile-task flows.
export function isDesktopExperience(platform:string,width:number):boolean{
 return platform==='web'&&width>=1024;
}
