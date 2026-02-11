import { NextRequest, NextResponse } from 'next/server';
import { dbGetReviews, dbAddReview } from '@/lib/db';

export async function GET(request: NextRequest) {
  const agentId = request.nextUrl.searchParams.get('agentId');
  if (!agentId) return NextResponse.json({ error: 'agentId param required' }, { status: 400 });
  const reviews = dbGetReviews(agentId);
  return NextResponse.json({ reviews });
}

export async function POST(request: NextRequest) {
  const { agentId, walletAddress, userName, rating, comment } = await request.json();
  if (!agentId || !walletAddress || !rating || !comment) {
    return NextResponse.json({ error: 'agentId, walletAddress, rating, and comment required' }, { status: 400 });
  }
  if (rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
  }
  const review = dbAddReview(agentId, walletAddress, userName || 'Anonymous', rating, comment);
  return NextResponse.json({ success: true, review });
}
