import { notFound } from 'next/navigation';
export default function DesignLayout({children}:{children:React.ReactNode}){if(process.env.OBTRIQ_RELEASE_ENV==='production')notFound();return children;}
