import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WildThread Co. ? Wear Your Wild',
  description: 'Autonomous AI agent for a women\'s empowerment POD business.',
  metadataBase: new URL('https://agentic-7bfb4ab1.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-white/10">
            <div className="container flex items-center justify-between py-4">
              <a href="/" className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l2.39 4.848L20 8l-4 3.9L17 18l-5-2.6L7 18l1-6.1L4 8l5.61-1.152L12 2z" fill="#22d3ee"/>
                </svg>
                <span className="font-semibold tracking-wide">WildThread Co.</span>
              </a>
              <nav className="flex items-center gap-4 text-sm">
                <a className="hover:underline" href="/dashboard">Dashboard</a>
                <a className="hover:underline" href="https://www.etsy.com" target="_blank">Etsy</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-white/10">
            <div className="container py-6 text-sm text-white/60">
              ? {new Date().getFullYear()} WildThread Co. ? Wear Your Wild
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
