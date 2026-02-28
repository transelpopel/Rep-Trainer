import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function getWarmthLevelLabel(level: number): string {
  const labels: { [key: number]: string } = {
    1: 'Cold — No Need',
    2: 'Cold — Has Need',
    3: 'Warm — Doubts, No Need',
    4: 'Warm — Has Need',
    5: 'Hot',
  };
  return labels[level] || 'Unknown';
}

export function getWarmthLevelDescription(level: number): string {
  const descriptions: { [key: number]: string } = {
    1: 'Unaware of product, doesn\'t need it. Sales rep must identify and politely exit.',
    2: 'Unaware of product, but has a need. Sales rep writes first.',
    3: 'Came via ad, unsure, doesn\'t actually need it. Sales rep must identify and exit.',
    4: 'Came via ad, has a real need, needs persuasion.',
    5: 'Came on their own, wants to buy, needs a nudge. Lead writes first.',
  };
  return descriptions[level] || 'Unknown warmth level';
}

export function shouldLeadWriteFirst(warmthLevel: number): boolean {
  return warmthLevel >= 4;
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function calculateAverageScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round((sum / scores.length) * 10) / 10;
}

export function getScoreColor(score: number): string {
  if (score >= 8) return 'text-green-600';
  if (score >= 6) return 'text-yellow-600';
  if (score >= 4) return 'text-orange-600';
  return 'text-red-600';
}

export function generateInviteToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + '...' : str;
}
