import type {ComponentProps} from 'react';

/** Apple SF Symbols are validated against the exact Expo UI Image API. */
export type NativeSystemSymbol=NonNullable<ComponentProps<typeof import('@expo/ui/swift-ui').Image>['systemName']>;

/** One shared semantic model; iOS owns SwiftUI scroll/list/row presentation. */
export type NativeGroupRow={
 key:string;title:string;subtitle?:string;systemImage?:NativeSystemSymbol;
 onPress:()=>void;
};
export type NativeGroupSection={
 key:string;title?:string;rows:readonly NativeGroupRow[];
 emptyMessage?:string;
};
