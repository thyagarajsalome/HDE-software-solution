import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#131314' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'HDE Software Solutions — Simple, Custom Software Engineering',
  description:
    'We design, build, and host custom web apps, mobile apps, AI tools, and desktop software—from idea to launch and ongoing support.',
  keywords: [
    'HDE',
    'HDE Software Solutions',
    'Custom Software',
    'Web Apps',
    'Mobile Apps',
    'AI Integration',
    'Desktop CAD Software',
    'Cloud Hosting',
  ],
  authors: [{ name: 'HDE Software Solutions' }],
  metadataBase: new URL('https://hde-software-solution.vercel.app'),
  openGraph: {
    title: 'HDE Software Solutions — Simple, Custom Software Engineering',
    description:
      'Custom web apps, mobile apps, AI tools, and desktop software built from idea to launch.',
    url: 'https://hde-software-solution.vercel.app',
    siteName: 'HDE Software Solutions',
    images: [
      {
        url: '/images/hde-logo-full.png',
        width: 1200,
        height: 630,
        alt: 'HDE Software Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDE Software Solutions — Simple, Custom Software Engineering',
    description:
      'Custom web apps, mobile apps, AI tools, and desktop software built from idea to launch.',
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
    <html lang="en" suppressHydrationWarning>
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'HDE Software Solutions',
              url: 'https://hde-software-solution.vercel.app',
              logo: 'https://hde-software-solution.vercel.app/images/hde-tech-logo.svg',
              description:
                'Custom web apps, mobile apps, AI tools, desktop CAD software, and managed cloud hosting.',
              email: 'hdeadmin@gmail.com',
              telephone: '+919113989237',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bengaluru',
                addressCountry: 'IN',
              },
              founder: {
                '@type': 'Person',
                name: 'Thyagaraja M',
                jobTitle: 'Product Developer | SaaS & AI Application Developer',
              },
              areaServed: 'Worldwide',
              serviceType: [
                'Web Application Development',
                'Mobile App Development',
                'AI Integration',
                'Desktop & CAD Software',
                'Cloud Hosting & Maintenance',
              ],
            }),
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased selection:bg-accent-soft selection:text-accent-ink min-h-screen">
        {children}
      </body>
    </html>
  );
}
