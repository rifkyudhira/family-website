import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const montserrat = localFont({ src: '../public/fonts/Montserrat-VariableFont_wght.ttf', variable: '--font-body', display: 'swap' });
const mattone = localFont({ src: [{ path: '../public/fonts/Mattone-Black.otf', weight: '900' }, { path: '../public/fonts/Mattone-Bold.otf', weight: '700' }], variable: '--font-heading', display: 'swap' });
export const metadata: Metadata = { title: 'Family — Your home for crypto', description: 'Manage, trade, and secure your digital assets effortlessly with Family’s user-friendly iOS wallet.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={`${montserrat.variable} ${mattone.variable}`}>{children}</body></html>; }
