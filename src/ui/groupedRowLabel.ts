/** Keep spoken navigation titles and supporting values consistent across renderers. */
export function groupedRowLabel(title:string,subtitle?:string):string{
 const detail=subtitle?.trim();
 return detail?title+', '+detail:title;
}
