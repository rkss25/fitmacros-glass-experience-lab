import type {Activity,Profile} from '../domain/types';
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
