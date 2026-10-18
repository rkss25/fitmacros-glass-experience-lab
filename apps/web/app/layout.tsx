import type {Metadata,Viewport} from 'next';
import '@fitmacros/design/tokens.css';
import './shell.css';
export const metadata:Metadata={title:'FitMacros · Experience Lab',description:'Isolated engineering pilot. No real accounts, billing or AI.',robots:{index:false,follow:false}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f8f9fc'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
