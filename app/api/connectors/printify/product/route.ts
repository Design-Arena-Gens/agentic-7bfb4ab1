import { NextResponse } from 'next/server';
import { createPrintifyProduct } from '@/lib/connectors/printify';

export async function GET() {
  const result = await createPrintifyProduct({
    title: 'Demo Feral & Feminine Tee',
    description: 'A bold statement tee to channel your untamed energy.'
  });
  return NextResponse.json({ ok: true, result });
}
