/** Shared status policy for the existing Log Food search screen.
 * Ordinary Ask/voice no-match notices are redundant with the centered
 * ListSearchEmptyState. Never suppress actionable camera, speech, save,
 * validation or other feedback.
 */
export const logFoodNoMatchFeedback={
 ask:'A reliable library match was not found. AI nutrition estimation is not connected in this Lab; refine the search or use Manual Log.',
 voice:'No reliable library match. Refine the search or add manually.'
} as const;

const routineNoMatchMessages=new Set<string>(Object.values(logFoodNoMatchFeedback));

export function shouldShowLogFoodFeedback(
 message:string,screen:string,allSearchSectionsEmpty:boolean
):boolean{
 return !!message&&!(screen==='search'&&allSearchSectionsEmpty&&routineNoMatchMessages.has(message));
}
