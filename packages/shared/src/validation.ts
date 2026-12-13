import { z } from 'zod';

export const REPORT_SEVERITIES = ['low', 'medium', 'high', 'critical'] as const;

export const reportSubmissionSchema = z.object({
  lat: z.number().min(8.0, 'Location outside Kerala bounds').max(13.0, 'Location outside Kerala bounds'),
  lng: z.number().min(74.0, 'Location outside Kerala bounds').max(78.0, 'Location outside Kerala bounds'),
  category: z.string().trim().min(1).max(64),
  severity: z.enum(REPORT_SEVERITIES),
  description: z.string().trim().max(500, 'Description must be 500 characters or less').optional().default(''),
  addressText: z.string().trim().max(300).optional().default(''),
});

export const removalRequestSchema = z.object({
  reportId: z.string().trim().min(1, 'Invalid report ID'),
  reason: z
    .string()
    .trim()
    .min(5, 'Please enter at least 5 characters explaining why this report should be removed.')
    .max(500, 'Reason must be 500 characters or less.'),
});

/**
 * Prevents leaking internal database schemas, constraints, or stack traces to end users.
 */
export function toSafeErrorMessage(err: unknown, fallback: string): string {
  if (!err || typeof err !== 'object') return fallback;
  const raw = 'message' in err ? String((err as { message: unknown }).message) : '';
  const lower = raw.toLowerCase();

  if (lower.includes('rate limit') || lower.includes('too many')) {
    return 'Too many requests. Please wait a few minutes before trying again.';
  }
  if (lower.includes('expired')) {
    return 'Your live camera timestamp expired (90s limit). Please retake the photo.';
  }
  if (lower.includes('row-level security') || lower.includes('permission denied')) {
    return 'You do not have permission to perform this action.';
  }
  if (lower.includes('duplicate') || lower.includes('unique constraint')) {
    return 'A duplicate entry was detected. Please retry.';
  }
  if (lower.includes('network') || lower.includes('fetch')) {
    return 'Network error. Please check your connection and try again.';
  }
  return fallback;
}
