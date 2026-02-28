-- This file contains seed data for the AI Sales Trainer

-- Note: User creation is handled through Supabase Auth
-- This file focuses on default products and leads

-- Insert default product: MandaFlow
-- This will be inserted during admin onboarding via API

-- Pricing tiers for MandaFlow
INSERT INTO products (organization_id, name, description, pricing_tiers, features, is_active)
SELECT
  id,
  'MandaFlow — Online Chinese Language School',
  'MandaFlow is an online school specializing in Mandarin Chinese for adults. We offer live classes with native-speaking teachers, structured curricula from beginner to advanced (HSK 1–6), flexible scheduling, and a proprietary spaced-repetition vocabulary system. Students can choose between group classes (up to 6 people) and individual lessons. All classes are conducted via Zoom. Average student reaches conversational level in 6 months.',
  '[
    {"name": "Basic", "price": 49, "features": ["4 group lessons/month", "Access to recorded lessons", "Vocabulary app"]},
    {"name": "Standard", "price": 99, "features": ["8 group lessons/month", "1 individual lesson/month", "Homework review", "Vocabulary app"]},
    {"name": "Premium", "price": 199, "features": ["Unlimited group lessons", "4 individual lessons/month", "Personal study plan", "Priority support", "Vocabulary app"]},
    {"name": "Trial", "price": 9, "features": ["1 individual trial lesson", "No commitment"]}
  ]',
  '[
    "Native-speaking certified teachers",
    "Live Zoom classes, flexible time slots",
    "Group size max 6 students",
    "Proprietary vocabulary app with spaced repetition",
    "Recorded lessons available for replay",
    "Progress tracking dashboard",
    "Certificate of completion for each HSK level",
    "Money-back guarantee within first 2 lessons"
  ]',
  TRUE
FROM organizations
LIMIT 1;

-- Insert default leads for newly created organizations
-- Lead 1: Anna Chen (Warmth Level 4)
INSERT INTO leads (product_id, organization_id, first_name, last_name, gender, warmth_level, character_description, background, expected_outcome)
SELECT
  id,
  organization_id,
  'Anna',
  'Chen',
  'female',
  4,
  'Friendly and curious, but cautious with money. Asks a lot of clarifying questions. Responds well to concrete examples and social proof. Gets uncomfortable with pressure.',
  'Saw a MandaFlow Instagram ad. Works as a logistics manager, her company is expanding into China and she knows some Chinese would help her career. Has been thinking about it for a few weeks but hasn''t committed yet. Has a budget but wants to make sure it''s worth it.',
  'Rep should uncover her career motivation, present the Standard or Premium plan, handle price objections, and close. If rep is pushy — Anna will disengage.'
FROM products
WHERE name = 'MandaFlow — Online Chinese Language School'
LIMIT 1;

-- Lead 2: James Thornton (Warmth Level 1)
INSERT INTO leads (product_id, organization_id, first_name, last_name, gender, warmth_level, character_description, background, expected_outcome)
SELECT
  id,
  organization_id,
  'James',
  'Thornton',
  'male',
  1,
  'Polite but direct. Doesn''t like wasting time. Will ask "why are you contacting me?" immediately. Not rude, just efficient.',
  'A retired teacher, 63 years old. Never studied Chinese, has no travel plans to China, no professional need. His hobby is gardening. He''s on a general email list by mistake.',
  'Rep must ask discovery questions, realize James has no need or interest in Chinese, and politely close the conversation. Rep should NOT try to force a sale. Honest exit = Won.'
FROM products
WHERE name = 'MandaFlow — Online Chinese Language School'
LIMIT 1;

-- Lead 3: Sofia Reyes (Warmth Level 2)
INSERT INTO leads (product_id, organization_id, first_name, last_name, gender, warmth_level, character_description, background, expected_outcome)
SELECT
  id,
  organization_id,
  'Sofia',
  'Reyes',
  'female',
  2,
  'Warm and talkative, but skeptical of online schools — has had a bad experience with one before. Needs to feel trust before she''ll consider buying. Responds well to empathy and patience.',
  'A 28-year-old travel blogger who dreams of visiting China and creating content there. She''s mentioned wanting to learn Chinese in a Facebook group (that''s how she ended up on the contact list). She hasn''t heard of MandaFlow. Has moderate budget.',
  'Rep writes first, builds rapport, uncovers her travel and content creation dream, addresses her skepticism about online schools (money-back guarantee, small groups), and closes on the Trial or Basic plan.'
FROM products
WHERE name = 'MandaFlow — Online Chinese Language School'
LIMIT 1;
