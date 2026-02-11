import { NextResponse } from 'next/server';
import { agents } from '@/data/agents';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get('q')?.toLowerCase() || '';
  const category = searchParams.get('category');
  const isFree = searchParams.get('free');
  const difficulty = searchParams.get('difficulty');
  const blockchain = searchParams.get('blockchain');
  const sortBy = searchParams.get('sort') || 'rating';
  const limit = parseInt(searchParams.get('limit') || '50');
  const offset = parseInt(searchParams.get('offset') || '0');

  let filtered = [...agents];

  // Search filter
  if (query) {
    filtered = filtered.filter(
      (agent) =>
        agent.name.toLowerCase().includes(query) ||
        agent.description.toLowerCase().includes(query) ||
        agent.shortDescription.toLowerCase().includes(query) ||
        agent.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  // Category filter
  if (category && category !== 'all') {
    filtered = filtered.filter((agent) => agent.category === category);
  }

  // Free filter
  if (isFree === 'true') {
    filtered = filtered.filter((agent) => agent.isFree);
  }

  // Difficulty filter
  if (difficulty) {
    filtered = filtered.filter((agent) => agent.difficulty === difficulty);
  }

  // Blockchain filter
  if (blockchain) {
    filtered = filtered.filter((agent) => agent.blockchain === blockchain);
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'popular':
        return (b.usageCount ?? 0) - (a.usageCount ?? 0);
      case 'rating':
      default:
        return b.rating - a.rating;
    }
  });

  // Paginate
  const paginated = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    agents: paginated,
    stats: {
      total: filtered.length,
      page: Math.floor(offset / limit) + 1,
      totalPages: Math.ceil(filtered.length / limit),
      hasMore: offset + limit < filtered.length,
    },
  });
}
