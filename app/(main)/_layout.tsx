import React from 'react';
import {Slot} from 'expo-router';

/** Web, PWA and Android retain the existing Shell-owned navigation. */
export default function MainFallbackLayout(){
 return <Slot/>;
}
