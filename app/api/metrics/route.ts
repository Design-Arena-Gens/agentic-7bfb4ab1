import { NextResponse } from 'next/server';
import { kvGet } from '@/lib/store';

export async function GET() {
  const runs = (await kvGet<number>('metrics:runs')) || 0;
  const lastRun = (await kvGet<any>('metrics:lastRun')) || null;
  return NextResponse.json({ runs, lastRun });
}
