import type {Activity,Goal,Profile} from '../domain/types';
import type {ChoiceOption} from './kit';

/** Identical option labels on the Goals and Profile pages; onboarding has its own explanatory copy. */
export const settingsActivityChoices:readonly ChoiceOption<Activity>[]=[
 {value:'sedentary',label:'Sedentary'},
 {value:'light',label:'Light'},
 {value:'moderate',label:'Moderate'},
 {value:'very',label:'Very Active'},
];

/** The BMR selection uses one wording and order in onboarding and profile editing. */
export const bmrSexChoices:readonly ChoiceOption<Profile['bmrCalculationSex']>[]=[
 {value:'female',label:'Female'},
 {value:'male',label:'Male'},
];

/** One domain-supported weekly pace menu for both onboarding and later Goals editing. */
export const defaultWeeklyPace=(goal:Goal):number=>
 goal==='lose'?.005:goal==='gain'?.0025:0;
export const weeklyPaceChoices=(goal:Goal):readonly ChoiceOption<number>[]=>
 (goal==='lose'?[.0025,.005,.0075]:goal==='gain'?[.00125,.0025,.005]:[0])
  .map(rate=>({value:rate,label:(rate*100).toFixed(rate===.00125?3:2)+'% per week'}));
