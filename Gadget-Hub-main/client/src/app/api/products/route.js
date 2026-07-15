import { NextResponse } from 'next/server';
import { filterProducts } from '@/data/products';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const params = Object.fromEntries(request.nextUrl.searchParams.entries());
  return NextResponse.json(filterProducts(params));
}
