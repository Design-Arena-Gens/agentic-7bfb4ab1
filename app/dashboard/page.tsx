"use client";

import { useEffect, useMemo, useState } from 'react';

export default function DashboardPage() {
  const [openaiKey, setOpenaiKey] = useState('');
  const [etsyKey, setEtsyKey] = useState('');
  const [printifyKey, setPrintifyKey] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    // Load cached keys from localStorage as a lightweight client-side helper
    setOpenaiKey(localStorage.getItem('OPENAI_API_KEY') || '');
    setEtsyKey(localStorage.getItem('ETSY_API_KEY') || '');
    setPrintifyKey(localStorage.getItem('PRINTIFY_API_KEY') || '');
  }, []);

  const canRun = useMemo(() => true, []);

  async function runAgent() {
    setStatus('Running...');
    try {
      const res = await fetch('/api/agent/run', { method: 'POST' });
      const data = await res.json();
      setStatus(data.message || 'Done');
    } catch (e: any) {
      setStatus(e?.message || 'Error');
    }
  }

  async function fetchMetrics() {
    const res = await fetch('/api/metrics');
    const data = await res.json();
    setMetrics(data);
  }

  function saveKeys() {
    localStorage.setItem('OPENAI_API_KEY', openaiKey);
    localStorage.setItem('ETSY_API_KEY', etsyKey);
    localStorage.setItem('PRINTIFY_API_KEY', printifyKey);
  }

  return (
    <section className="container py-12 space-y-8">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div className="max-w-xl space-y-3">
          <h1 className="text-3xl font-bold">Automation Dashboard</h1>
          <p className="text-white/80">
            Control and monitor the WildThread agent. Environment variables on the server take precedence; these fields are just for your local convenience.
          </p>
        </div>
        <button className="btn" disabled={!canRun} onClick={runAgent}>Run Agent</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <h2 className="text-xl font-semibold">API Keys (local cache)</h2>
          <label className="block text-sm">OpenAI API Key
            <input className="input mt-1" value={openaiKey} onChange={e => setOpenaiKey(e.target.value)} placeholder="sk-..." />
          </label>
          <label className="block text-sm">Etsy API Key
            <input className="input mt-1" value={etsyKey} onChange={e => setEtsyKey(e.target.value)} placeholder="..." />
          </label>
          <label className="block text-sm">Printify API Key
            <input className="input mt-1" value={printifyKey} onChange={e => setPrintifyKey(e.target.value)} placeholder="..." />
          </label>
          <div className="flex gap-3">
            <button className="btn" onClick={saveKeys}>Save to Browser</button>
          </div>
          {status && <div className="text-sm text-white/70">Status: {status}</div>}
        </div>

        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Metrics</h2>
            <button className="btn bg-white/10 hover:bg-white/20" onClick={fetchMetrics}>Refresh</button>
          </div>
          <pre className="text-xs whitespace-pre-wrap bg-black/30 rounded p-3 min-h-[160px]">{JSON.stringify(metrics, null, 2) || 'No data yet'}</pre>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-3">One-click Operations</h2>
        <div className="grid md:grid-cols-3 gap-3">
          <a className="btn bg-white/10 hover:bg-white/20" href="/api/connectors/etsy/listing" target="_blank">Post Etsy Listing (demo)</a>
          <a className="btn bg-white/10 hover:bg-white/20" href="/api/connectors/printify/product" target="_blank">Create Printify Product (demo)</a>
          <a className="btn bg-white/10 hover:bg-white/20" href="/api/cron/daily" target="_blank">Run Daily Cron</a>
        </div>
      </div>
    </section>
  );
}
