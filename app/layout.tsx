import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Marketing Strategy — Organic Growth Planner',
  description: 'Generate a full organic marketing strategy for your app or website',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-neutral-950 text-neutral-100 min-h-screen`}>
        <header className="border-b border-neutral-800 px-6 py-4 flex items-center gap-3">
          <span className="text-2xl">📣</span>
          <a href="/" className="text-lg font-bold tracking-tight hover:text-purple-400 transition-colors">
            Marketing Strategy
          </a>
          <span className="ml-auto">
            <a href="/projects" className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors">
              My Projects →
            </a>
          </span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
