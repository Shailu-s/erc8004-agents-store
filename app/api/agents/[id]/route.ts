import { NextResponse } from 'next/server';
import { getAgentById, getRelatedAgents, mockReviews } from '@/data/agents';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const agent = getAgentById(id);

  if (!agent) {
    return NextResponse.json(
      { error: 'Agent not found' },
      { status: 404 }
    );
  }

  const related = getRelatedAgents(id);
  const reviews = mockReviews[id] || [];

  return NextResponse.json({
    agent,
    related,
    reviews,
  });
}
