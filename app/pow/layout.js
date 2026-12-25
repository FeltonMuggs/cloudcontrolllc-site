export const metadata = {
  metadataBase: new URL('https://cloudcontrolllc.com'),
  title: 'Cocaine 2 Blockchain by Felton Muggs — Memoir | Proof of Worth Press',
  description:
    'Cocaine 2 Blockchain: A Proof of Worth Story — a memoir by Felton Muggs, from 4 a.m. offshore poker tables to building on the blockchain. Kindle pre-order open now; paperback and hardcover coming from Proof of Worth Press.',
  keywords: ['Cocaine 2 Blockchain', 'Cocaine and Blockchain', 'Felton Muggs', 'blockchain memoir', 'online poker memoir', 'Proof of Worth Press', 'Kindle pre-order'],
  authors: [{ name: 'Felton Muggs', url: 'https://www.amazon.com/author/feltonmuggs' }],
  alternates: { canonical: '/pow/' },
  openGraph: {
    title: 'Cocaine 2 Blockchain — A Proof of Worth Story',
    description: 'The first title from Proof of Worth Press. A memoir by Felton Muggs. Kindle pre-order open now; print editions coming.',
    url: 'https://cloudcontrolllc.com/pow/',
    siteName: 'Proof of Worth Press',
    type: 'book',
    images: [
      {
        url: '/pow/cocaine-2-blockchain-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Cocaine 2 Blockchain: A Proof of Worth Story by Felton Muggs — Proof of Worth Press',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@FeltonMuggs',
    title: 'Cocaine 2 Blockchain — A Proof of Worth Story',
    description: 'The first title from Proof of Worth Press. Kindle pre-order open now.',
    images: ['/pow/cocaine-2-blockchain-og.jpg'],
  },
};

export default function PowLayout({ children }) {
  return children;
}
