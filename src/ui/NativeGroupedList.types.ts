import type {LucideIcon} from 'lucide-react-native';

/** Shared semantic row glyphs; no separate native-only SF icon roster.
 * Identical category/action icons are used across the native and fallback lists.
 */
export type NativeGroupRow={
 key:string;title:string;subtitle?:string;
 Icon?:LucideIcon;iconColor?:string;
 onPress:()=>void;
};
export type NativeGroupSection={
 key:string;title?:string;headerStyle?:'muted'|'content';rows:readonly NativeGroupRow[];
 emptyMessage?:string;
};
