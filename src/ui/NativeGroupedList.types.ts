/** One shared semantic model; iOS owns SwiftUI scroll/list/row presentation. */
export type NativeGroupRow={
 key:string;title:string;subtitle?:string;systemImage?:string;
 onPress:()=>void;
};
export type NativeGroupSection={
 key:string;title?:string;rows:readonly NativeGroupRow[];
 emptyMessage?:string;
};
