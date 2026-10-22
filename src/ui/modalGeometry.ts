/** Screen-space menu placement shared by native and browser presentations. */
export type Rect={x:number;y:number;width:number;height:number};
export function positionAnchoredMenu(anchor:Rect,viewport:{width:number;height:number;top:number;bottom:number},menu:{width:number;height:number},margin=12){
 const left=Math.max(margin,Math.min(anchor.x+anchor.width-menu.width,viewport.width-margin-menu.width));
 const below=viewport.height-viewport.bottom-(anchor.y+anchor.height)-8;
 const above=anchor.y-viewport.top-8;
 const openAbove=below<menu.height&&above>below;
 const available=Math.max(100,openAbove?above:below);
 const height=Math.min(menu.height,available);
 const top=openAbove?Math.max(viewport.top+margin,anchor.y-8-height):
  Math.min(viewport.height-viewport.bottom-margin-height,anchor.y+anchor.height+8);
 return {left,top:Math.max(viewport.top+margin,top),height,openAbove};
}
