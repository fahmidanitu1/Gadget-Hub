import { NextResponse } from 'next/server';
import { findProductById } from '@/data/products';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  const product = findProductById(params.id);

  if (!product) {
    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json(product);
}
