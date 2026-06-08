import './globals.css';

export const metadata = {
  title: 'NSK Tijdrijden 2026',
  description:
    'Nationaal Studenten Kampioenschap Tijdrijden 2026 — 26 september, Willem-Alexanderbaan Zevenhuizen. Georganiseerd door WTOS Delft & Domrenner Utrecht.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0D0D0D',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
