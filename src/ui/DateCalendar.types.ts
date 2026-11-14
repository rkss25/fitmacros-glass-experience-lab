/** Shared date-only contract. Keep ISO civil-day strings, never timestamps. */
export type DateCalendarProps={
 multiple:boolean;
 selectedDays:string[];
 initialDay:string;
 onChange:(days:string[])=>void;
 minDay?:string;
 maxDay?:string;
};
