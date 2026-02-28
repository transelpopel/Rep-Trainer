// User Types
export type UserRole = 'super_admin' | 'admin' | 'salesperson';
export type TrafficType = 'cold' | 'warm' | 'both';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  organization_id?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Organization {
  id: string;
  name: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Product Types
export interface PricingTier {
  name: string;
  price: number;
  features: string[];
}

export interface Product {
  id: string;
  team_id: string;
  name: string;
  description: string;
  pricing_tiers: PricingTier[];
  features: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Lead Types
export type WarmthLevel = 1 | 2 | 3 | 4 | 5;

export interface Lead {
  id: string;
  product_id: string;
  team_id: string;
  first_name: string;
  last_name: string;
  gender: 'male' | 'female' | 'other';
  warmth_level: WarmthLevel;
  character_description: string;
  background: string;
  motivation?: string;
  expected_outcome?: string;
  created_at: string;
  updated_at: string;
}

// Training Session Types
export type SessionOutcome = 'won' | 'lost' | 'pending';
export type SessionEndReason = 'closed' | 'honest_exit' | 'bad_behavior' | 'early_exit' | null;

export interface TrainingSession {
  id: string;
  salesperson_id: string;
  lead_id: string;
  product_id: string;
  started_at: string;
  ended_at?: string;
  outcome: SessionOutcome;
  end_reason?: SessionEndReason;
  overall_score?: number;
  messages: Message[];
  scoring_result?: ScoringResult;
  created_at: string;
}

// Message Types
export interface Message {
  id: string;
  session_id: string;
  sender_type: 'salesperson' | 'lead';
  sender_id: string;
  content: string;
  created_at: string;
}

// Scoring Types
export interface MetricScore {
  score: number;
  breakdown: string;
}

export interface ScoringResult {
  id: string;
  session_id: string;
  salesperson_id: string;
  overall_score: number;
  scores: {
    needs_discovery: MetricScore;
    objection_handling: MetricScore;
    empathy: MetricScore;
    product_presentation: MetricScore;
    price_handling: MetricScore;
    closing: MetricScore;
  };
  overall_summary: string;
  created_at: string;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  full_name: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  session: {
    access_token: string;
    refresh_token: string;
  };
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
