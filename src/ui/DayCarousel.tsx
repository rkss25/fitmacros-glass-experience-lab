/** TypeScript-only companion for native iOS DayCarousel.ios.tsx.
 * There is no supported generic-platform weekly strip or custom press animation.
 * Metro must resolve the .ios component for the one active iOS target.
 */
export type DayCarouselProps={
 selected:string;
 onSelect:(day:string)=>void;
};
export function DayCarousel(_props:DayCarouselProps):null {
 throw new Error('Native iOS DayCarousel must resolve DayCarousel.ios.tsx.');
}
