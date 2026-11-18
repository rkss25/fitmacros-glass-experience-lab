/** One date-selection contract reused by all Go to Date, Copy Day, Copy and Move consumers.
 * Platform adapters own rendering; consumer state and day keys do not fork. */
export type DateCalendarProps={
 multiple:boolean;
 selectedDays:string[];
 initialDay:string;
 /** Explicit focus command: day#revision, needed when Today is already selected
  * but the user has browsed to another calendar month. */
 focusRequest?:string;
 onChange:(days:string[])=>void;
 minDay?:string;
 maxDay?:string;
 /** Parent sheets suspend scrolling while the month/year chooser is active. */
 onMonthYearChooserChange?:(open:boolean)=>void;
};
