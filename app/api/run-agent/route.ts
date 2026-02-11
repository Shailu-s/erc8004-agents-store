import { NextRequest, NextResponse } from 'next/server';
import { getAgentById } from '@/data/agents';

/**
 * POST /api/run-agent
 *
 * Runs the agent in-browser via Tokamak AI Gateway (Qwen / DeepSeek).
 * Requires TOKAMAK_AI_BASE_URL and TOKAMAK_AI_API_KEY in env.
 *
 * Body: { agentId: string, prompt: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { agentId, prompt } = body;

    if (!agentId || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'agentId and prompt are required' },
        { status: 400 }
      );
    }

    const agent = getAgentById(agentId);
    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    }

    const trimmedPrompt = prompt.trim().slice(0, 4000);
    if (!trimmedPrompt) {
      return NextResponse.json({ error: 'Prompt cannot be empty' }, { status: 400 });
    }

    const baseUrl = process.env.TOKAMAK_AI_BASE_URL;
    const apiKey = process.env.TOKAMAK_AI_API_KEY;
    const model = process.env.TOKAMAK_AI_MODEL || 'deepseek-chat';

    if (!baseUrl || !apiKey) {
      return NextResponse.json(
        { error: 'AI gateway not configured (TOKAMAK_AI_BASE_URL and TOKAMAK_AI_API_KEY required)' },
        { status: 503 }
      );
    }

    const normalizedBase = baseUrl.replace(/\/$/, '');
    const openAiBaseUrl = normalizedBase.endsWith('/v1') ? normalizedBase : `${normalizedBase}/v1`;

    try {
      const OpenAI = (await import('openai')).default;
      const openai = new OpenAI({
        apiKey,
        baseURL: openAiBaseUrl,
      });

      const completion = await openai.chat.completions.create({
        model,
        messages: [
          {
            role: 'system',
            content: `You are an AI assistant in the style of "${agent.name}". ${agent.shortDescription || ''}. Respond helpfully and concisely. Keep responses under 400 words unless the user asks for more.`,
          },
          { role: 'user', content: trimmedPrompt },
        ],
        max_tokens: 1024,
        temperature: 0.7,
      });

      const result = completion.choices[0]?.message?.content?.trim() || 'No response generated.';
      return NextResponse.json({
        inBrowser: true,
        result,
        agentName: agent.name,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'LLM request failed';
      return NextResponse.json(
        { error: `Agent run failed: ${message}` },
        { status: 502 }
      );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { error: `Run agent failed: ${message}` },
      { status: 500 }
    );
  }
}
