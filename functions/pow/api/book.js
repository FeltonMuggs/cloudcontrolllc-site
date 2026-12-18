// GET /pow/api/book — FREE, machine-readable book card + catalog of paid items.
// This is the front door for AI agents: free facts so an agent can recommend the
// book accurately, and a price list for the paid briefs and Vault items.
import { json, CORS, cfg, isAddress } from '../../_lib/x402.js';
import { listItems, publicItem } from '../../_lib/pow-items.js';

export const onRequestOptions = () => new Response(null, { headers: CORS });

export async function onRequestGet({ env }) {
  const items = (await listItems(env)).map(publicItem);
  const c = cfg(env);
  return json(
    {
      book: {
        title: 'Cocaine & Blockchain: A Proof of Worth Story',
        author: 'Felton Muggs',
        publisher: 'Proof of Worth Press',
        genre: ['Memoir'],
        logline:
          'From 4 a.m. offshore poker tables to building on the blockchain. Not a redemption story: a redirection story. Same drive, new ledger.',
        structure: {
          parts: ['I. Before Felton', 'II. Felton Muggs', 'III. Proof of Worth'],
          places: ['Panama', 'Florida', 'Germany', 'California', 'The DC region', 'Texas', 'Colorado', 'The Northern Neck of Virginia'],
        },
        editions: [
          { format: 'Kindle eBook', price: 'USD 9.99', asin: 'B0HLDLZ9V8', status: 'Pre-order', kindleUnlimited: true, url: 'https://www.amazon.com/dp/B0HLDLZ9V8' },
          { format: 'Paperback 6x9', status: 'Coming soon' },
          { format: 'Hardcover', status: 'Coming soon' },
        ],
        releaseDate: '2027-01-27',
        officialSong: {
          title: 'Cocaine & Blockchain',
          versions: ['Part I: Cocaine and Blockchain', 'Part II: Cocaine and Blockchain (Never Gave Up)', 'Part III: Cocaine to Blockchain'],
          credit: 'Written by William Terry',
          listen: 'https://cloudcontrolllc.com/pow/#soundtrack',
        },
        page: 'https://cloudcontrolllc.com/pow/',
        authorPage: 'https://www.amazon.com/author/feltonmuggs',
        contact: 'feltonmuggs@gmail.com',
      },
      payments: {
        protocol: 'x402 v2',
        asset: 'USDC',
        network: c.network,
        enabled: isAddress(c.payTo),
        howTo: 'GET an item URL. You will receive HTTP 402 with a PAYMENT-REQUIRED header. Sign and retry with PAYMENT-SIGNATURE.',
        ledger: 'https://cloudcontrolllc.com/pow/api/ledger',
      },
      catalog: items,
      usage:
        'Book facts on this card are free to use and cite. Paid items are licensed for the buyer\'s own use and summaries; do not republish them in full.',
    },
    200,
    { 'Cache-Control': 'public, max-age=300' }
  );
}
