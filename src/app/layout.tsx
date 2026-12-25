import '@/styles/tailwind.css';
import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import Header from '@/components/Header';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { THEME_COLORS, themeInitScript } from '@/lib/theme';

const description =
  "I'm Davide Locatelli, a full-stack Senior Developer based in Italy, building accessible and inclusive web products at Accenture.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s - ${SITE_NAME}`,
    default: `${SITE_NAME} - Senior Developer`,
  },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    url: '/',
    title: `${SITE_NAME} - Senior Developer`,
    description,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLORS.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLORS.dark },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${GeistSans.className} h-full pb-24 text-neutral-900 antialiased selection:bg-emerald-300 selection:text-emerald-900 dark:text-neutral-100 dark:selection:bg-emerald-800 dark:selection:text-emerald-50`}
      >
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
