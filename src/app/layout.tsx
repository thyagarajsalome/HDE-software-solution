import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f1ee' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0c' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'HDE — Capable Software Engineering Studio',
  description:
    'HDE is a specialized engineering studio creating customized software applications. From scratch to production deployment, desktop CAD engines, AI integrations, mobile apps, and 24/7 cloud hosting.',
  keywords: [
    'HDE',
    'HDE Software',
    'Custom Software Studio',
    'Full Stack Web Apps',
    'Desktop CAD Software',
    'Generative AI Integration',
    'API Gateways',
    'Mobile Apps',
    'CLI Tools',
    'Cloud Hosting Solutions',
  ],
  authors: [{ name: 'HDE Software Studio' }],
  metadataBase: new URL('https://hde-software-solution.vercel.app'),
  openGraph: {
    title: 'HDE — Capable Software Engineering Studio',
    description:
      'We build customized software applications from scratch to production hosting and maintenance.',
    url: 'https://hde-software-solution.vercel.app',
    siteName: 'HDE Software Studio',
    images: [
      {
        url: '/images/hde-logo-full.png',
        width: 1200,
        height: 630,
        alt: 'HDE Software Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDE — Capable Software Engineering Studio',
    description:
      'We build customized software applications from scratch to production hosting and maintenance.',
    images: ['/images/hde-logo-full.png'],
  },
  icons: {
    icon: '/images/hde-tech-logo.svg',
    apple: '/images/hde-tech-logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('color-scheme') || localStorage.getItem('hde-theme');
                  var meta = document.querySelector('meta[name="color-scheme"]');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || saved === 'light') {
                    if (meta) meta.setAttribute('content', saved);
                    document.documentElement.classList.toggle('dark', saved === 'dark');
                    document.documentElement.setAttribute('data-theme', saved);
                  } else {
                    if (meta) meta.setAttribute('content', 'light dark');
                    document.documentElement.classList.toggle('dark', prefersDark);
                    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-bg text-ink antialiased selection:bg-invert-bg selection:text-invert-fg min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
