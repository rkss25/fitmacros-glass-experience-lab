import Svg,{Path} from 'react-native-svg';
// Lucide numbers: https://github.com/lucide-icons/lucide/blob/main/icons/numbers.svg
// Exact upstream blob 656d986c63badd96b237ff0e6b622b7fb9076e24.
// The pinned package predates this glyph; preserve its actual paths without a dependency upgrade.
/*
ISC License
Copyright (c) 2026 Lucide Icons and Contributors
Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.
THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
export function NumbersGlyph({size=17,color,strokeWidth=2}:{size?:number;color:string;strokeWidth?:number}){
 return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
  <Path d="m10 4 2.6-1.95a.25.25 0 0 1 .4.2V10"/>
  <Path d="M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4 2 2 0 0 1 0 4 4 4 0 0 1-2-.535"/>
  <Path d="M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1"/>
 </Svg>;
}
