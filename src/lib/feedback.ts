/** Learner feedback, shared by the feedback form, the admin list and the server. */
export const FEEDBACK_CATEGORIES = ['problem', 'idea', 'content', 'praise'] as const;
export type FeedbackCategory = (typeof FEEDBACK_CATEGORIES)[number];

export const FEEDBACK_LABEL: Record<FeedbackCategory, string> = {
  problem: 'Something is not working',
  idea: 'Suggest an improvement',
  content: 'A course or lesson needs fixing',
  praise: 'Something I liked',
};

export interface FeedbackItem {
  id: string;
  created_at: string;
  user_email: string;
  user_name: string;
  category: FeedbackCategory;
  message: string;
  /** 1 to 5 stars, if given */
  rating?: number;
  /** The site page the feedback was sent from, e.g. /learn/abc/def */
  page?: string;
  course_title?: string;
  lesson_title?: string;
  /** Sent by someone using a free pass */
  has_free_pass: boolean;
  status: 'new' | 'done';
}

export const FEEDBACK_PATH = '/feedback';

/** Link to the feedback form that remembers where the person was. */
export function feedbackHref(from?: { page?: string; course?: string; lesson?: string; category?: FeedbackCategory }): string {
  const q = new URLSearchParams();
  if (from?.page) q.set('from', from.page);
  if (from?.course) q.set('course', from.course);
  if (from?.lesson) q.set('lesson', from.lesson);
  if (from?.category) q.set('type', from.category);
  const s = q.toString();
  return s ? `${FEEDBACK_PATH}?${s}` : FEEDBACK_PATH;
}
