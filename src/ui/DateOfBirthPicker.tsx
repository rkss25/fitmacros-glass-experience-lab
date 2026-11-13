import React from 'react';
import {DateCalendar} from './DateCalendar';

export function DateOfBirthPicker({value,minDay,maxDay,onChange}:{
 value:string;minDay:string;maxDay:string;onChange:(value:string)=>void;
}){
 return <DateCalendar multiple={false} selectedDays={[value]} initialDay={value}
  minDay={minDay} maxDay={maxDay}
  onChange={dates=>{if(dates[0])onChange(dates[0]);}}/>;
}
