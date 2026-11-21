/** Native-camera inverse mask: outside is dark; rounded barcode window is clear.
 * Original guide geometry: 76% width, 26% height, 35% top and 26pt corners.
 */
export function barcodeOutsideDimPath(width:number,height:number):string{
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)return '';
 const left=width*.12,right=width*.88,top=height*.35,bottom=height*.61;
 const radius=Math.min(26,(right-left)/2,(bottom-top)/2);
 return [
  `M 0 0 H ${width} V ${height} H 0 Z`,
  `M ${left+radius} ${top} H ${right-radius}`,
  `A ${radius} ${radius} 0 0 1 ${right} ${top+radius}`,
  `V ${bottom-radius} A ${radius} ${radius} 0 0 1 ${right-radius} ${bottom}`,
  `H ${left+radius} A ${radius} ${radius} 0 0 1 ${left} ${bottom-radius}`,
  `V ${top+radius} A ${radius} ${radius} 0 0 1 ${left+radius} ${top} Z`
 ].join(' ');
}
