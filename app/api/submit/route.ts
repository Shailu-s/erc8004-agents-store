import { NextRequest, NextResponse } from 'next/server';
import { dbAddSubmission, dbGetSubmissions } from '@/lib/db';

/**
 * POST /api/submit — Submit a new AI agent (persisted to SQLite)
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

    const submission = dbAddSubmission({
      name: body.name,
      shortDescription: body.shortDescription,
      description: body.description,
      category: body.category,
      tags: body.tags,
      website: body.website,
      demoUrl: body.demoUrl,
      contractAddress: body.contractAddress,
      blockchain: body.blockchain,
      difficulty: body.difficulty,
      isFree: body.isFree,
      price: body.price,
      submittedBy: body.submittedBy || 'anonymous',
    });

    return NextResponse.json({
      success: true,
      message: 'Agent submitted successfully! Our team will review it within 24-48 hours.',
      submission: {
        id: submission.id,
        name: submission.name,
        status: submission.status,
        submittedAt: submission.created_at,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { error: `Failed to process submission: ${message}` },
      { status: 500 }
    );
  }
}

export async function GET() {
  const submissions = dbGetSubmissions();
  return NextResponse.json({
    submissions: submissions.map((s) => ({
      id: s.id,
      name: s.name,
      status: s.status,
      submittedAt: s.created_at,
    })),
    count: submissions.length,
  });
}
