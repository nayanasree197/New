import { Inter, Outfit } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata = {
  title: 'S.S Akshaya Seva Samithi - Serving Humanity with Compassion',
  description: 'Serving humanity with compassion through social welfare, emergency assistance, blood donation, animal protection, and community service. Regd No: 26/2020.',
  keywords: 'NGO, Blood Donation, Animal Rescue, Child Welfare, Orphan Support, Humanitarian Services, Proddatur, Andhra Pradesh, India',
  openGraph: {
    title: 'S.S Akshaya Seva Samithi',
    description: 'Serving humanity with compassion through social welfare, emergency assistance, blood donation, animal protection, and community service.',
    url: 'https://ssakshayasevasamithi.org',
    siteName: 'S.S Akshaya Seva Samithi',
    locale: 'en_US',
    type: 'website',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: {
    locale: string;
  };
}

export default async function RootLayout({ children, params: { locale } }: RootLayoutProps) {
  // Validate that the incoming locale is supported
  const locales = ['en', 'te'];
  if (!locales.includes(locale)) {
    notFound();
  }

  // Load messages for the provider
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/logo/logo.png" />
      </head>
      <body className="flex flex-col min-h-screen">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
