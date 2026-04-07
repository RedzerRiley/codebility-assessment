import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Dev Journal',
  description: 'A simple blog about modern web development with Next.js.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <div className="header-inner">
              <a href="/" className="site-title">
                The Dev <span>Journal</span>
              </a>
              <div className="header-meta">
                <div>Web Development &amp; Engineering</div>
                <div>
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
            </div>
            <div className="header-rule">
              Latest Articles &mdash; Next.js &mdash; Styling &mdash; APIs &mdash; Deployment
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            &copy; {new Date().getFullYear()} The Dev Journal &mdash; Built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}
