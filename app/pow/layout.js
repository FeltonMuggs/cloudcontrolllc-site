export const metadata = {
  metadataBase: new URL('https://cloudcontrolllc.com'),
  title: 'Proof of Worth Press — Cocaine & Blockchain by Felton Muggs',
  description:
    'Proof of Worth Press is an independent imprint publishing under its own Bowker-registered ISBNs, with the Kindle edition on Amazon KDP. First title: Cocaine & Blockchain: A Proof of Worth Story by Felton Muggs. Kindle pre-order open now.',
  alternates: { canonical: '/pow/' },
  openGraph: {
    title: 'Cocaine & Blockchain — A Proof of Worth Story',
    description: 'The first title from Proof of Worth Press. A memoir by Felton Muggs. Kindle pre-order open now; print editions coming.',
    url: 'https://cloudcontrolllc.com/pow/',
    siteName: 'Proof of Worth Press',
    type: 'book',
    images: [
      {
        url: '/pow/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Cocaine & Blockchain: A Proof of Worth Story by Felton Muggs — Proof of Worth Press',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@FeltonMuggs',
    title: 'Cocaine & Blockchain — A Proof of Worth Story',
    description: 'The first title from Proof of Worth Press. Kindle pre-order open now.',
    images: ['/pow/og.jpg'],
  },
};

export default function PowLayout({ children }) {
  return children;
}
