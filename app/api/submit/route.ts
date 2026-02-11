import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/submit — Submit a new AI agent
 *
 * Currently stores submissions in-memory (would go to Supabase in production).
 * Each submission gets a unique ID and 'pending' status for review.
 */

interface SubmissionPayload {
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  tags: string;
  website: string;
  demoUrl: string;
  contractAddress: string;
  blockchain: string;
  difficulty: string;
  isFree: boolean;
  price: string;
  submittedBy?: string;
}

// In-memory store (would be Supabase in production)
const submissions: Array<SubmissionPayload & { id: string; submittedAt: string; status: string }> = [];

export async function POST(request: NextRequest) {
  try {
    const body: SubmissionPayload = await request.json();

    // Validate required fields
    if (!body.name || !body.shortDescription || !body.description) {
      return NextResponse.json(
        { error: 'Name, short description, and description are required.' },
        { status: 400 }
      );
    }

    if (!body.contractAddress || !body.blockchain) {
      return NextResponse.json(
        { error: 'Contract address and blockchain are required.' },
        { status: 400 }
      );
    }

    if (!body.category || !body.difficulty) {
      return NextResponse.json(
        { error: 'Category and difficulty are required.' },
        { status: 400 }
      );
    }

    const submission = {
      ...body,
      id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };

    submissions.push(submission);

    return NextResponse.json({
      success: true,
      message: 'Agent submitted successfully! Our team will review it within 24-48 hours.',
      submission: {
        id: submission.id,
        name: submission.name,
        status: submission.status,
        submittedAt: submission.submittedAt,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to process submission. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    submissions: submissions.map((s) => ({
      id: s.id,
      name: s.name,
      status: s.status,
      submittedAt: s.submittedAt,
    })),
    count: submissions.length,
  });
}
