export type HeaderActionDescriptor={label:string;destructive?:boolean;systemImage?:string;nativeAssetName?:string};

/** Only publish a new native menu configuration when its presentation or
 * share payload changes. Callback identities are not presentation.
 */
export function headerRegistrationKey(shareText:string|undefined,
 actions:readonly HeaderActionDescriptor[]|undefined):string{
 return JSON.stringify([shareText??null,(actions??[]).map(action=>
  [action.label,action.destructive===true,action.systemImage??null,action.nativeAssetName??null])]);
}
