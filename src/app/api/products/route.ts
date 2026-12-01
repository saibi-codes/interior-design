import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/store';
import type { Product } from '@/lib/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const style = searchParams.get('style') || undefined;
    const inStock = searchParams.get('inStock') === 'true';

    const products = getProducts({ category, style, inStock });
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}