import { NextRequest, NextResponse } from 'next/server';
import { dbGetBookmarks, dbAddBookmark, dbRemoveBookmark } from '@/lib/db';

export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get('wallet');
  if (!wallet) return NextResponse.json({ error: 'wallet param required' }, { status: 400 });
  const bookmarks = dbGetBookmarks(wallet);
  return NextResponse.json({ bookmarks });
}

export async function POST(request: NextRequest) {
  const { wallet, agentId } = await request.json();
  if (!wallet || !agentId) return NextResponse.json({ error: 'wallet and agentId required' }, { status: 400 });
  dbAddBookmark(wallet, agentId);
  return NextResponse.json({ success: true, bookmarks: dbGetBookmarks(wallet) });
}

export async function DELETE(request: NextRequest) {
  const { wallet, agentId } = await request.json();
  if (!wallet || !agentId) return NextResponse.json({ error: 'wallet and agentId required' }, { status: 400 });
  dbRemoveBookmark(wallet, agentId);
  return NextResponse.json({ success: true, bookmarks: dbGetBookmarks(wallet) });
}
