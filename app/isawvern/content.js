// Shared iSawVern content, used by the page and by its structured data (layout.js).
// Office pricing approved Dec 10, 2026.

export const PRICING_TIERS = [
  {
    name: 'Founding pilot',
    price: '$0',
    amount: 0,
    unit: '90 days · one office',
    body: 'Vern on your main line, five-field messages, 911 and 988 routing. In return: feedback and a case study.',
    featured: true,
  },
  {
    name: 'Office line',
    price: '$499',
    amount: 499,
    unit: 'per office / month',
    body: 'Receptionist on the office line around the clock, clean messages to staff, and an office finder for callers.',
  },
  {
    name: 'Office + ledger',
    price: '$999',
    amount: 999,
    unit: 'per office / month',
    body: 'Everything in Office line, plus a partner dashboard and tamper-evident intake records once the ledger goes live.',
  },
  {
    name: 'Statewide',
    price: 'Custom',
    amount: null,
    unit: 'multi-office agencies',
    body: 'Sovereign deployment across every office, one contract, volume pricing and an independent BMM assessment.',
  },
];

export const FAQS = [
  {
    q: 'What is iSawVern?',
    a: 'iSawVern, pronounced "I saw Vern," is an AI receptionist and legal navigator for public defender offices, built by Cloud Control LLC in Colonial Beach, Virginia. Vern answers the office line, takes a short message and points callers to the right public defender office.',
  },
  {
    q: 'Is Vern a lawyer? Does he give legal advice?',
    a: 'No. Vern is a legal navigator, not a licensed attorney. He gives no legal advice, makes no predictions about outcomes, and using him does not create an attorney-client relationship.',
  },
  {
    q: 'What does Vern ask callers?',
    a: 'Five details: client name, court, next court date, case number and a callback number. He never asks what happened and kindly stops anyone who starts to describe their case, because that call is not privileged.',
  },
  {
    q: 'What happens in an emergency or a crisis?',
    a: 'Emergencies are directed to 911, and anyone in crisis hears about the 988 Suicide & Crisis Lifeline.',
  },
  {
    q: 'How much does iSawVern cost for a public defender office?',
    a: 'A founding pilot is free for 90 days for one office. After that, the Office line plan is $499 per office per month, Office + ledger is $999 per office per month, and statewide agencies get custom pricing.',
  },
  {
    q: 'Is the blockchain ledger live?',
    a: 'Not yet. Hash-anchored, tamper-evident intake records are in development. Pilots start with the receptionist, and the ledger is added when it is ready.',
  },
  {
    q: 'Is iSawVern affiliated with the Virginia Indigent Defense Commission?',
    a: 'No. iSawVern is an independent Cloud Control LLC product and is not affiliated with VIDC or any state agency.',
  },
];
