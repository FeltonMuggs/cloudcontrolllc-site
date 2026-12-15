export const metadata = {
  metadataBase: new URL('https://cloudcontrolllc.com'),
  title: 'x402 Machine Payments — Get Paid by AI Agents | Cloud Control LLC',
  description:
    'A live x402 demo: a web page that AI agents pay for per request in USDC, with no accounts, cards or middlemen. Cloud Control LLC sets up x402 payments for Northern Neck businesses. Runs on the Base Sepolia test network.',
  keywords: [
    'x402',
    'HTTP 402 Payment Required',
    'machine payments',
    'AI agent payments',
    'pay per crawl',
    'USDC payments',
    'Base network',
    'Cloud Control LLC',
    'Northern Neck Virginia',
  ],
  alternates: { canonical: '/x402' },
  openGraph: {
    title: 'Get paid by the AI agents already reading your site — Cloud Control LLC',
    description: 'A live x402 machine-payment demo. Ask the paid page for content and see exactly what an AI agent sees.',
    url: 'https://cloudcontrolllc.com/x402',
    siteName: 'Cloud Control LLC',
    type: 'website',
    images: [{ url: '/logo.png' }],
  },
};

export default function X402Layout({ children }) {
  return children;
}
