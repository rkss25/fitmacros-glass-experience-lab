/** One Check eligibility rule for every native/fallback FixedModal renderer.
 * Omitted dirty means this is a creation/commit action, not a tracked edit.
 * A tracked edit with no change is not submittable.
 */
export function fixedModalCheckDisabled(blocked:boolean,dirty:boolean|undefined){
 return blocked || dirty===false;
}
