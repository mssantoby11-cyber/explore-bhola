import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Explore Bhola | Discover the island district', description: 'Explore the places, people and stories of Bhola, Bangladesh.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
