import { PRICING_TIERS, FAQS } from './content';

const URL_ = 'https://cloudcontrolllc.com/isawvern';
const DESCRIPTION =
  'iSawVern (pronounced "I saw Vern") is an AI receptionist and legal navigator for public defender offices. Vern answers the office line, takes a five-detail message, routes emergencies to 911 and 988, and never takes case facts on an open call. Founding pilot free for 90 days. Not legal advice.';

export const metadata = {
  metadataBase: new URL('https://cloudcontrolllc.com'),
  title: 'iSawVern — AI Receptionist & Legal Navigator for Public Defender Offices | Cloud Control LLC',
  description: DESCRIPTION,
  keywords: [
    'AI receptionist for public defender offices',
    'AI legal navigator',
    'public defender office phone answering',
    'indigent defense technology',
    'Virginia public defender',
    'legal intake AI',
    'tamper-evident legal records',
    'iSawVern',
    'Vern AI',
    'Cloud Control LLC',
    'Colonial Beach Virginia',
    'Northern Neck Virginia',
  ],
  alternates: { canonical: '/isawvern' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'iSawVern — Every call answered. AI receptionist for public defender offices.',
    description:
      'Vern answers the office line, takes clean messages and points callers to the right public defender office. Founding pilot free for 90 days.',
    url: URL_,
    siteName: 'Cloud Control LLC',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/isawvern/og.jpg',
        width: 1200,
        height: 627,
        alt: 'Vern, the iSawVern AI legal navigator, beside the headline "Your rights, immutably navigated."',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iSawVern — AI receptionist for public defender offices',
    description: 'Every call answered. Legal navigation, not legal advice. Founding pilot free for 90 days.',
    images: ['/isawvern/og.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://cloudcontrolllc.com/#org',
      name: 'Cloud Control LLC',
      url: 'https://cloudcontrolllc.com',
      logo: 'https://cloudcontrolllc.com/logo.png',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Colonial Beach',
        addressRegion: 'VA',
        addressCountry: 'US',
      },
      areaServed: { '@type': 'State', name: 'Virginia' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL_}#app`,
      name: 'iSawVern',
      alternateName: ['Vern', 'iSawVern.ai'],
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: URL_,
      description: DESCRIPTION,
      publisher: { '@id': 'https://cloudcontrolllc.com/#org' },
      audience: { '@type': 'BusinessAudience', name: 'Public defender offices and law firms' },
      offers: PRICING_TIERS.filter((t) => t.amount !== null).map((t) => ({
        '@type': 'Offer',
        name: t.name,
        price: String(t.amount),
        priceCurrency: 'USD',
        description: t.body,
        url: `${URL_}#pricing`,
      })),
    },
    {
      '@type': 'VideoObject',
      '@id': `${URL_}#video`,
      name: 'iSawVern: AI Legal Navigator for Public Defender Offices',
      description:
        'How Vern, an AI receptionist and legal navigator, answers every call for a public defender office, the safeguards it follows, and the founding pilot offer. Legal navigation, not legal advice.',
      thumbnailUrl: 'https://cloudcontrolllc.com/isawvern/isawvern-explainer-poster.jpg',
      contentUrl: 'https://cloudcontrolllc.com/isawvern/isawvern-explainer.mp4',
      uploadDate: '2026-12-14',
      duration: 'PT4M54S',
      publisher: { '@id': 'https://cloudcontrolllc.com/#org' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL_}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Cloud Control LLC', item: 'https://cloudcontrolllc.com' },
        { '@type': 'ListItem', position: 2, name: 'iSawVern', item: URL_ },
      ],
    },
  ],
};

export default function ISawVernLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
