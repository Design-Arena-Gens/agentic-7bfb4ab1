import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { generateListingIdeas, writeDescription } from '@/lib/llm';
import { buildTagsFromTitle } from '@/lib/seo';
import { createPrintifyProduct } from '@/lib/connectors/printify';
import { postListing } from '@/lib/connectors/etsy';
import { kvIncr, kvSet } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  // Optionally ensure this is invoked by Vercel cron by checking a header
  const hdrs = headers();
  const isCron = hdrs.get('x-vercel-cron') === '1';

  const startedAt = Date.now();
  const ideas = await generateListingIdeas('Daily: empowerment quote + wildflower motif');
  const title = ideas[0];
  const description = await writeDescription(title);
  const tags = buildTagsFromTitle(title);
  const printify = await createPrintifyProduct({ title, description });
  const etsy = await postListing({ title, description, tags });

  const cronCount = await kvIncr('metrics:cronRuns');
  await kvSet('metrics:lastCron', { at: new Date().toISOString(), ms: Date.now() - startedAt, isCron });

  return NextResponse.json({ ok: true, cronCount, title, printify, etsy, isCron });
}
