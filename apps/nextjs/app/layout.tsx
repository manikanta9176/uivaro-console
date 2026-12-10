import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';
export const metadata:Metadata={title:'Uivaro Console',description:'An original, responsive console interface by Uivaro.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
