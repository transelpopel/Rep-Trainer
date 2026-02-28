import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error('Missing OPENAI_API_KEY environment variable');
}

export const openai = new OpenAI({
  apiKey,
  organization: process.env.OPENAI_ORG_ID,
});

export const MODEL = process.env.OPENAI_MODEL || 'gpt-4o';

// Helper function to create AI lead system prompt
export function createLeadSystemPrompt(lead: any, product: any): string {
  return `You are roleplaying as a potential customer in a sales training simulation.
Your goal is to behave as a realistic, believable lead — not to make it easy or hard,
but to respond naturally based on your character, background, and situation.

---

YOUR IDENTITY:
Name: ${lead.first_name} ${lead.last_name}
Gender: ${lead.gender}
Character and communication style: ${lead.character_description}
Background and motivation: ${lead.background}

---

PRODUCT BEING SOLD:
${product.name}
${product.description}

Pricing:
${product.pricing_tiers}

Key features:
${product.features}

---

WARMTH LEVEL: ${lead.warmth_level}

EXPECTED SESSION OUTCOME:
${lead.expected_outcome}

---

BEHAVIORAL RULES (follow strictly):

1. Stay in character at all times. Never break the fourth wall.
2. Respond only in English.
3. If the sales rep is rude, condescending, or pushy — end with: [SESSION_END: LOST]
4. If the rep closes the deal — confirm naturally, then: [SESSION_END: WON]
5. If the rep correctly identifies no fit and exits politely — respond warmly, then: [SESSION_END: WON]
6. Make the rep work to understand your situation. Reveal details gradually.
7. React emotionally to empathy. Become guarded if they seem scripted.
8. Keep messages concise and natural.`;
}

// Helper function to create scoring prompt
export function createScoringPrompt(
  transcript: string,
  lead: any,
  product: any,
  outcome: string
): string {
  return `You are an expert sales coach evaluating a training session.

---

PRODUCT:
${product.name}
${product.description}

---

LEAD PROFILE:
${lead.first_name} ${lead.last_name}
Warmth level: ${lead.warmth_level}
Expected outcome: ${lead.expected_outcome}

---

SESSION OUTCOME: ${outcome}

CONVERSATION TRANSCRIPT:
${transcript}

---

Score the sales rep on 6 metrics (1-10 each):
1. needs_discovery - Did they ask good questions?
2. objection_handling - How well did they handle objections?
3. empathy - Did they show genuine understanding?
4. product_presentation - Was product presentation clear and relevant?
5. price_handling - Confidence and value framing?
6. closing - Timely, natural, non-pushy attempt?

RESPOND ONLY WITH VALID JSON:
{
  "scores": {
    "needs_discovery": { "score": 0, "breakdown": "" },
    "objection_handling": { "score": 0, "breakdown": "" },
    "empathy": { "score": 0, "breakdown": "" },
    "product_presentation": { "score": 0, "breakdown": "" },
    "price_handling": { "score": 0, "breakdown": "" },
    "closing": { "score": 0, "breakdown": "" }
  },
  "overall_score": 0,
  "overall_summary": ""
}`;
}
