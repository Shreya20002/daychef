import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

export const config = {
  runtime: 'edge', // Using Edge runtime for blazing fast streaming responses
};

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Stays secure on Vercel's backend servers
});

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: openai('gpt-4o-mini'), // Highly cost-efficient, fast model for hackathons
      system: `You are the PrepPerfect culinary logistics core engine. 
      Analyze the user's daily calendar constraints and budget.
      Respond ONLY with a valid JSON object matching this structure:
      {
        "recipe": "string",
        "steps": [{"id": "b1", "task": "string", "duration": "string"}],
        "groceryList": [{"id": "g1", "item": "string", "category": "string", "bought": false}],
        "budgetFeasibility": {"estimatedCost": 0.00, "budgetCap": 0.00, "substitutionAdvice": "string"}
      }`,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}