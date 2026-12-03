/** Keep the approved default density; honor larger type by letting each row grow. */
export function compactTextLineLimit(fontScale:number,standardLimit:1|2):number|undefined{
 return fontScale>1?undefined:standardLimit;
}
