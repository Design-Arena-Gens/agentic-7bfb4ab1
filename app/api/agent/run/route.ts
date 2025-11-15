import { NextResponse } from 'next/server';
import { generateListingIdeas, writeDescription } from '@/lib/llm';
import { buildTagsFromTitle } from '@/lib/seo';
import { createPrintifyProduct } from '@/lib/connectors/printify';
import { postListing } from '@/lib/connectors/etsy';
import { kvIncr, kvSet } from '@/lib/store';

export async function POST() {
  const startedAt = Date.now();
  const ideas = await generateListingIdeas('Women empowerment + boho wildflower graphics');
  const title = ideas[0];
  const description = await writeDescription(title);
  const tags = buildTagsFromTitle(title);

  const printify = await createPrintifyProduct({ title, description });
  const etsy = await postListing({ title, description, tags });

  const runCount = await kvIncr('metrics:runs');
  await kvSet('metrics:lastRun', { at: new Date().toISOString(), ms: Date.now() - startedAt });

  return NextResponse.json({
    ok: true,
    message: 'Agent run completed',
    runCount,
    title,
    tags,
    printify,
    etsy,
  });
}
