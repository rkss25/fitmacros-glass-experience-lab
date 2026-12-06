import {createContext} from 'react';
/** Presentation semantics, not a second card or modal renderer. */
export const FixedModalSurfaceContext=createContext(false);

/** Compact centered dialogs share presentation semantics with their body/actions.
 * Calendar, anchored menus, fixed sheets and bottom tasks keep their own roles. */
export const CompactDialogSurfaceContext=createContext(false);
