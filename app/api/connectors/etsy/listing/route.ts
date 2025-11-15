import { NextResponse } from 'next/server';
import { postListing } from '@/lib/connectors/etsy';
import { buildTagsFromTitle } from '@/lib/seo';

export async function GET() {
  const title = 'Demo Wildflower Spirit Tee';
  const description = 'A boho wildflower tee celebrating feminine strength. Soft cotton, made-to-order.';
  const tags = buildTagsFromTitle(title);
  const result = await postListing({ title, description, tags });
  return NextResponse.json({ ok: true, result });
}
