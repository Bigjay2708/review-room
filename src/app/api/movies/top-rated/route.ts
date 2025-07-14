import { NextRequest, NextResponse } from 'next/server';
import { getTopRatedMovies } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1', 10);

  try {
    const data = await getTopRatedMovies(page);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in top-rated movies API:', error);
    return NextResponse.json({ error: 'Failed to fetch movies' }, { status: 500 });
  }
}
