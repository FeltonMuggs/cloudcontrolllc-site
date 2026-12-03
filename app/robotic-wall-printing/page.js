const VIDEO_ID = 'sLqE3WLMCNQ';
const SHORT_URL = 'https://youtube.com/shorts/9JrCIyBzPiM';

const EQUIPMENT = [
  { title: 'Vertical wall printers', text: 'Rail-mounted inkjet heads that print full-color images directly onto interior and exterior walls, floor to ceiling.' },
  { title: 'Robotic arms', text: 'Industrial arms with spray heads for large murals, textured surfaces and repeatable brand graphics.' },
  { title: 'Spray-painting drones', text: 'Tethered drones that reach multi-story and industrial exteriors without scaffolding or lifts.' },
];

const JOBS = ['Commercial murals', 'Schools and campuses', 'Offices and lobbies', 'Storefront signage', 'Multi-story exteriors', 'Industrial facilities'];

const FUNDING = [
  { title: 'SBA loans', text: 'Small Business Administration equipment and microloan programs built for owner-operators.' },
  { title: 'Local credit unions', text: 'Community lenders that know the local market and finance equipment for new ventures.' },
  { title: 'Economic development grants', text: 'County and state programs that support new businesses, especially in HUBZone and rural communities.' },
];

function Card({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <h3 className="font-serif text-xl font-semibold text-cream">{title}</h3>
      <p className="mt-2 leading-relaxed text-sky-light/80">{text}</p>
    </div>
  );
}

export default function RoboticWallPrintingPage() {
  return (
    <main className="bg-navy-deep text-cream">
      {/* ===== NAV ===== */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-6 py-3.5 md:px-10">
          <a href="/" className="group flex items-center gap-3">
            <img src="/logo.png" alt="Cloud Control LLC" className="h-10 w-auto opacity-90 transition-opacity group-hover:opacity-100" />
            <span className="hidden font-serif text-base font-semibold leading-none text-cream/80 transition-colors group-hover:text-cream sm:block">
              Cloud Control <span className="text-sky-light">LLC</span>
            </span>
          </a>
          <a href="mailto:everett@cloudcontrolllc.com?subject=Robotic%20Wall%20Printing" className="rounded-full bg-wheat px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-lg shadow-wheat/20 transition-transform hover:scale-[1.04] active:scale-95">
            Start a conversation
          </a>
        </div>
      </header>

      {/* ===== HERO: muted background loop ===== */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/CloudControl_RoboticWallPrinting_Hero_poster.jpg"
          aria-hidden="true"
        >
          <source src="/media/CloudControl_RoboticWallPrinting_Hero_1920x1080_muted.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/20" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-40 md:px-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Project · Construction Robotics</p>
          <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.04] md:text-7xl">
            Robots that <em className="text-wheat">paint walls.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sky-light/85 md:text-xl">
            How to launch a robotic wall printing business: the equipment, the jobs it serves and the funding paths open to local owner-operators.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#watch" className="rounded-full bg-wheat px-6 py-3 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]">Watch the overview</a>
            <a href={SHORT_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-wheat/60">90-second Short</a>
          </div>
        </div>
      </section>

      {/* ===== VIDEO ===== */}
      <section id="watch" className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-medium md:text-5xl">The overview</h2>
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40" style={{ paddingTop: '56.25%' }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="Robots That Paint Walls: A Small Business Playbook"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-sm text-sky-light/60">Narration and illustrations are AI-generated.</p>
        </div>
      </section>

      {/* ===== EQUIPMENT / JOBS / FUNDING ===== */}
      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-6xl space-y-16">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Equipment</p>
            <h2 className="font-serif text-3xl font-medium md:text-4xl">Three ways robots put paint on a wall</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">{EQUIPMENT.map((c) => <Card key={c.title} {...c} />)}</div>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Jobs</p>
            <h2 className="font-serif text-3xl font-medium md:text-4xl">Where the work is</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {JOBS.map((j) => (
                <li key={j} className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sky-light/90">{j}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-wheat">Funding</p>
            <h2 className="font-serif text-3xl font-medium md:text-4xl">Paying for the first machine</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">{FUNDING.map((c) => <Card key={c.title} {...c} />)}</div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-wheat/30 bg-gradient-to-br from-white/[0.07] to-transparent p-10 text-center md:p-14">
          <h2 className="font-serif text-3xl font-medium md:text-4xl">Verifiable infrastructure, from the ground up.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-sky-light/80">
            Cloud Control LLC builds verifiable data for the built environment. Exploring robotics for your buildings, campus or town? Let&rsquo;s talk.
          </p>
          <a href="mailto:everett@cloudcontrolllc.com?subject=Robotic%20Wall%20Printing" className="mt-8 inline-block rounded-full bg-wheat px-7 py-3.5 text-sm font-semibold text-navy-900 transition-transform hover:scale-[1.04]">
            Start a conversation
          </a>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-navy-900 px-6 pb-12 pt-8 md:px-10">
        <div className="mx-auto flex max-w-8xl flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Cloud Control LLC" className="h-10 w-auto" />
            <span className="text-sm text-sky-light/70">Cloud Control LLC &middot; Colonial Beach, VA</span>
          </div>
          <p className="text-sm text-sky-light/60">&copy; {new Date().getFullYear()} Cloud Control LLC &mdash; All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  );
}
