import type {Metadata,Viewport} from 'next';
import '@fitmacros/design/tokens.css';
import './shell.css';
export const metadata:Metadata={title:'fitmacros — Experience Lab',description:'Interactive preview of a minimal, fluid and premium nutrition experience. Sample data only.',robots:{index:false,follow:false}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f8f9fc'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
