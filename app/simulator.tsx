import React from 'react';
import {Redirect} from 'expo-router';
/** Legacy deep links resolve to the only Simulator presentation. */
export default function SimulatorRedirect(){return <Redirect href="/outlook"/>;}
