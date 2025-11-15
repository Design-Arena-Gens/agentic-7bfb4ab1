import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Wear Your Wild
          </h1>
          <p className="mt-4 text-white/80 text-lg">
            WildThread Co. is an autonomous AI-driven print-on-demand brand
            building empowering apparel for women worldwide. Products are
            designed, listed, and optimized while you sleep.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/dashboard" className="btn">Open Dashboard</Link>
            <a href="https://agentic-7bfb4ab1.vercel.app/api/agent/run" className="btn bg-white/10 hover:bg-white/20">
              Run Agent Now
            </a>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-white/80">
            <li className="card">SEO-optimized Etsy listings</li>
            <li className="card">Printify product automation</li>
            <li className="card">Payoneer payout prep</li>
            <li className="card">Daily cron scheduling</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-3">Today\'s Plan</h3>
          <ol className="list-decimal list-inside space-y-2 text-white/80">
            <li>Generate 3 empowerment quotes + wildflower concepts</li>
            <li>Create mockups & publish products to Etsy via Printify</li>
            <li>Optimize titles, tags, and descriptions</li>
            <li>Check payouts and update metrics</li>
          </ol>
          <div className="mt-6 text-sm text-white/60">
            This is a fully serverless app designed for Vercel deployment. Configure API keys in environment variables to unlock full automation.
          </div>
        </div>
      </div>
    </section>
  );
}
