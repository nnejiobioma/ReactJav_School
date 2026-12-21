import type { FreePassOffer } from '@/lib/freePass';

export type UserRole = 'student' | 'instructor' | 'admin' | 'super_admin';

export type Privilege =
  | 'learning:read'
  | 'learning:save_state'
  | 'cbt:take'
  | 'notes:manage'
  | 'courses:create'
  | 'courses:edit'
  | 'courses:delete'
  | 'cbt:manage'
  | 'students:view'
  | 'attendance:manage'
  | 'tuition:review'
  | 'tuition:approve'
  | 'governance:audit'
  | 'roles:assign'
  | 'system:full_control';

export const ROLE_PRIVILEGES: Record<UserRole, Privilege[]> = {
  student: [
    'learning:read',
    'learning:save_state',
    'cbt:take',
    'notes:manage',
  ],
  instructor: [
    'learning:read',
    'learning:save_state',
    'cbt:take',
    'notes:manage',
    'courses:create',
    'courses:edit',
    'cbt:manage',
    'students:view',
    'attendance:manage',
  ],
  admin: [
    'learning:read',
    'learning:save_state',
    'cbt:take',
    'notes:manage',
    'courses:create',
    'courses:edit',
    'courses:delete',
    'cbt:manage',
    'students:view',
    'attendance:manage',
    'tuition:review',
    'tuition:approve',
    'governance:audit',
  ],
  super_admin: [
    'learning:read',
    'learning:save_state',
    'cbt:take',
    'notes:manage',
    'courses:create',
    'courses:edit',
    'courses:delete',
    'cbt:manage',
    'students:view',
    'attendance:manage',
    'tuition:review',
    'tuition:approve',
    'governance:audit',
    'roles:assign',
    'system:full_control',
  ],
};

export interface FirebaseCustomClaims {
  role: UserRole;
  privileges: Privilege[];
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isInstructor: boolean;
  isStudent: boolean;
  updated_at?: string;
  [key: string]: any;
}

export type SubscriptionStatus = 'none' | 'pending_approval' | 'active' | 'rejected' | 'expired';

export interface Profile {
  id: string;
  firebase_uid?: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  privileges?: Privilege[];
  custom_claims?: FirebaseCustomClaims;
  bio?: string | null;
  created_at: string;
  // Intranet & Subscription Clearance
  subscription_status?: SubscriptionStatus;
  subscription_plan?: 'term' | 'annual' | 'lifetime' | 'monthly' | 'quarterly' | 'yearly';
  payment_reference?: string;
  payment_date?: string;
  admin_granted?: boolean;
  granted_at?: string;
  granted_by?: string;
  rejection_reason?: string;
  // Direct Tutoring & Track Study Records
  tutoring_enrolled?: boolean;
  /** The learner's name when a parent or guardian asks for tutoring from their own account */
  tutoring_learner_name?: string;
  tutoring_track_id?: string;
  tutoring_track_name?: string;
  tutoring_enrolled_at?: string;
  tutoring_frequency?: string;
  tutoring_mentor_name?: string;
  tutoring_age?: number;
  tutoring_age_tier?: string;
  tutoring_parent_name?: string;
  tutoring_parent_email?: string;
  tutoring_parent_phone?: string;
  tutoring_parent_relationship?: string;
  tutoring_parental_consent?: boolean;
  tutoring_parental_consent_at?: string;
  tutoring_objective?: string;
  // Student Registration Details
  registration_completed?: boolean;
  phone?: string;
  country?: string;
  state?: string;
  education_level?: string;
  preferred_track?: string;
  experience_level?: string;
  career_goal?: string;
  emergency_contact?: string;
  // Legal Policies Acceptance & Compliance
  privacy_accepted?: boolean;
  privacy_accepted_at?: string;
  terms_accepted?: boolean;
  terms_accepted_at?: string;
}

export interface Course {
  id: string;
  instructor_id: string;
  title: string;
  slug: string;
  /** Former URL slugs; visiting one redirects to the current slug. */
  previous_slugs?: string[];
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  price: number;
  thumbnail_url: string;
  is_published: boolean;
  created_at: string;
  updated_at?: string;
  instructor?: Profile;
  sections?: Section[];
  enrollments_count?: number;
  average_rating?: number;
  reviews_count?: number;
  // ReactJav Track & Programme Metadata
  track?: string;
  outcome_hook?: string;
  duration_weeks?: number;
  weekly_hours?: string;
  skills?: string[];
  sponsorship_note?: string;
  /** CBT exam taken at the end of the course. */
  final_exam_id?: string;
  /** Raised when the built-in course is rewritten, so it replaces older saved copies. */
  content_version?: number;
  is_now_open?: boolean;
  is_popular?: boolean;
  cohort_date?: string;
}

export interface Section {
  id: string;
  course_id: string;
  title: string;
  position: number;
  created_at?: string;
  lessons?: Lesson[];
}

/** A student's question on a lesson, as everyone on the lesson sees it. */
export interface LessonQuestion {
  id: string;
  course_id: string;
  course_title: string;
  lesson_id: string;
  lesson_title: string;
  user_name: string;
  user_avatar?: string;
  role?: string;
  question: string;
  asked_at: string;
  answer?: string;
  answered_by?: string;
  answered_at?: string;
}

/** A question as instructors and admins see it on the Questions page. */
export interface ManagedLessonQuestion extends LessonQuestion {
  /** Empty for questions asked before askers' emails were recorded */
  user_email: string;
  /** Set once the student has been emailed the answer */
  answer_emailed_at?: string;
}

/** Old shape: questions used to be stored on each lesson (now only read when moving them over). */
export interface LessonQaItem {
  id: string;
  user_name: string;
  user_avatar?: string;
  role?: string;
  time_ago: string;
  /** When the question was asked (questions asked on the site); shown as a relative time */
  asked_at?: string;
  question: string;
  answer?: string;
  answered_by?: string;
  answered_at?: string;
  votes?: number;
}

export interface LessonResourceItem {
  id: string;
  name: string;
  type: string;
  size: string;
  url?: string;
  description?: string;
}

export interface Lesson {
  id: string;
  section_id: string;
  parent_lesson_id?: string | null;
  title: string;
  type: 'video' | 'article' | 'quiz';
  video_url?: string | null;
  content?: string | null;
  duration_seconds: number;
  position: number;
  is_free_preview: boolean;
  created_at?: string;
  is_completed?: boolean;
  last_position_seconds?: number;
  quiz_questions?: QuizQuestion[];
  sub_lessons?: Lesson[];
  /**
   * Set by the server on a paid lesson sent to someone without access: only the
   * outline is included (no text, video, notes, resources or quiz).
   */
  content_locked?: boolean;
  // Enhanced Lesson Content & Student Materials
  summary?: string;
  implementation_tip?: string;
  lecture_notes?: string;
  qa_items?: LessonQaItem[];
  resources?: LessonResourceItem[];
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  enrolled_at: string;
  payment_status?: 'pending' | 'paid';
  amount_paid?: number;
  payment_reference?: string;
  course?: Course;
}

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  course_id?: string;
  is_completed: boolean;
  last_position_seconds: number;
  user_notes?: string;
  updated_at: string;
}

export interface LearningCheckpoint {
  user_id: string;
  course_id: string;
  course_title: string;
  lesson_id: string;
  lesson_title: string;
  last_position_seconds: number;
  duration?: number;
  is_completed: boolean;
  updated_at: string;
}

export interface QuizQuestion {
  id: string;
  lesson_id: string;
  question: string;
  options: string[];
  /** Only on the server and for instructors; students get it from /api/quiz/grade. */
  correct_option_index?: number;
  explanation?: string;
  position: number;
}

export interface QuizSubmission {
  id: string;
  user_id: string;
  lesson_id: string;
  score: number;
  passed: boolean;
  answers: Record<string, number>;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  course_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user?: Profile;
}

// ==========================================
// CBT (Computer-Based Testing) Types
// ==========================================

export interface CBTQuestion {
  id: string;
  exam_id: string;
  question: string;
  options: string[];
  /** Only on the server; students get it from /api/cbt/grade after submitting. */
  correct_option_index?: number;
  explanation?: string;
  topic: string;
  position: number;
}

export interface CBTExam {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  duration_minutes: number;
  passing_score_percent: number;
  total_questions: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  questions: CBTQuestion[];
  created_at: string;
}

export interface CBTAttempt {
  id: string;
  user_id: string;
  exam_id: string;
  exam_title: string;
  score: number; // percentage e.g. 85
  passed: boolean;
  total_questions: number;
  answered_count: number;
  correct_count: number;
  time_spent_seconds: number;
  answers: Record<string, number>; // questionId -> selectedOptionIndex
  flagged_questions: string[]; // questionIds flagged for review
  /** Correct answers and explanations, returned by the server when the attempt was graded. */
  review?: Record<string, { correct: boolean; correct_option_index: number; explanation?: string }>;
  /** The order the questions were shown in for this attempt (they are shuffled each time). */
  question_order?: string[];
  /** For each question, the order its answer choices were shown in (original option indexes). */
  option_orders?: Record<string, number[]>;
  created_at: string;
}

// ==========================================
// Live Virtual Room & Office Hours Types
// ==========================================

export interface LiveParticipant {
  id: string;
  name: string;
  avatar_url: string;
  role: UserRole;
  is_speaking?: boolean;
  is_muted?: boolean;
  is_camera_on?: boolean;
  has_hand_raised?: boolean;
}

export interface LiveChatMessage {
  id: string;
  room_id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string;
  sender_role: UserRole;
  message: string;
  timestamp: string;
  is_announcement?: boolean;
}

/** A scheduled live class. Students join through the meeting link (Google Meet, Zoom, ...). */
export interface LiveSession {
  id: string;
  title: string;
  description?: string;
  course_title?: string;
  host_name?: string;
  /** Start time, ISO 8601. */
  starts_at: string;
  duration_minutes: number;
  /** https link to the meeting. Only signed-in students with intranet access receive it. */
  meeting_url: string;
  updated_at?: string;
}

export interface LiveRoom {
  id: string;
  title: string;
  description: string;
  instructor_id: string;
  instructor_name: string;
  instructor_avatar: string;
  course_id?: string;
  course_title?: string;
  is_active: boolean;
  scheduled_time: string;
  participant_count: number;
  tags: string[];
  created_at: string;
}

// ==========================================
// Intranet & Subscription Clearance Types
// ==========================================

export interface SubscriptionPlan {
  id: 'term' | 'annual' | 'lifetime';
  name: string;
  tagline: string;
  price: number;
  period: string;
  popular?: boolean;
  features: string[];
  intranet_perks: string[];
}

export interface IntranetAccessRequest {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_avatar?: string;
  plan_id: 'term' | 'annual' | 'lifetime' | 'monthly' | 'quarterly' | 'yearly';
  /** For a course pass: when it stops giving access (set by the server on approval) */
  expires_at?: string;
  plan_name: string;
  amount_paid: number;
  payment_method: 'credit_card' | 'bank_transfer' | 'campus_voucher' | 'free_pass';
  /** A free 1-month pass the student claimed themselves (see lib/freePass) */
  is_free_pass?: boolean;
  payment_reference: string;
  payment_date: string;
  status: SubscriptionStatus;
  admin_granted: boolean;
  reviewed_at?: string;
  reviewed_by?: string;
  rejection_reason?: string;
  course_id?: string;
  course_title?: string;
  /** What the request unlocks; older local records have none */
  kind?: 'programme' | 'tutoring' | 'subscription';
  track_id?: string;
  track_name?: string;
  /** For a tutoring request: the learner, lesson and contact details from the form */
  details?: Record<string, any>;
}

export interface IntranetBulletin {
  id: string;
  title: string;
  category: 'Exam' | 'Lecture' | 'Maintenance' | 'Admission';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  author: string;
  author_role: string;
  content: string;
  created_at: string;
}

// ==========================================
// Direct Tutoring Attendance Tracking Types
// ==========================================

/**
 * One 1-on-1 tutoring class. It counts (for attendance and the tutor's pay)
 * only when both the student and the tutor have confirmed it.
 */
export interface TutoringAttendanceRecord {
  id: string;
  student_email: string;
  student_name: string;
  track_name?: string;
  tutor_email: string;
  tutor_name: string;
  /** When the class starts (ISO time) */
  starts_at: string;
  duration_minutes: number;
  topic?: string;
  created_at: string;
  /** When the student confirmed the class took place, if they have */
  student_confirmed_at: string | null;
  /** When the tutor confirmed the class took place, if they have */
  tutor_confirmed_at: string | null;
}

/** A student with an approved 1-on-1 tutoring request. */
export interface TutoringStudent {
  email: string;
  name: string;
  track_name?: string;
}

// ==========================================
// Site-Wide Content Management (CMS) Types
// ==========================================

export interface SiteHeroContent {
  announcement_link_text: string;
  eyebrow: string;
  title_prefix: string;
  title_highlight: string;
  subtitle: string;
  search_placeholder: string;
}

export interface SiteFlagshipContent {
  badge: string;
  title: string;
  description: string;
  next_intake: string;
  duration: string;
  sponsorship: string;
  partner_badge: string;
  enrolled_count_text: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  thumbnail_url?: string;
}

export interface SiteCatalogHeaderContent {
  eyebrow: string;
  title: string;
  description?: string;
}

export interface SitePartitionGatewayContent {
  eyebrow: string;
  title_prefix: string;
  title_public_highlight: string;
  title_intranet_highlight: string;
  subtitle: string;
  public_title: string;
  public_badge: string;
  public_description: string;
  public_bullets: string[];
  public_cta_1_text: string;
  public_cta_2_text: string;
  intranet_title: string;
  intranet_badge: string;
  intranet_description: string;
  intranet_bullets: string[];
  intranet_cta_text: string;
}

export interface SiteLearningPillar {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface SiteLearningModelContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  pillars: SiteLearningPillar[];
}

export interface SiteDirectTutoringContent {
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  zone_1_title: string;
  zone_1_desc: string;
  zone_2_title: string;
  zone_2_desc: string;
  zone_3_title: string;
  zone_3_desc: string;
  cta_primary_text: string;
  cta_whatsapp_text: string;
  whatsapp_number?: string;
}

export interface SiteTestimonialItem {
  id: string;
  /** The statement shown on the card. */
  quote: string;
  /** Course label shown above the statement. */
  outcome: string;
  /** Old fields: no longer shown, and removed before content reaches a page. */
  name?: string;
  role?: string;
  avatar?: string;
}

export interface SiteTestimonialsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: SiteTestimonialItem[];
}

export interface SiteFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteFaqContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: SiteFaqItem[];
}

export interface SiteBottomCtaContent {
  title_prefix: string;
  title_highlight: string;
  subtitle: string;
  cta_primary_text: string;
  cta_secondary_text: string;
}

export interface SiteFooterContent {
  brand_tagline: string;
  mission_badge: string;
  copyright_text: string;
  alliance_1: string;
  alliance_2: string;
  alliance_3: string;
}

export interface SiteTutoringHeroContent {
  badge: string;
  title_prefix: string;
  title_highlight: string;
  subtitle: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  cta_whatsapp_text: string;
  whatsapp_number?: string;
}

export interface SiteTutoringZonesContent {
  zone_1_badge: string;
  zone_1_title: string;
  zone_1_subtitle: string;
  zone_2_badge: string;
  zone_2_title: string;
  zone_2_subtitle: string;
}

export interface SiteTutoringMetricsContent {
  metric_1_value: string;
  metric_1_label: string;
  metric_1_sub: string;
  metric_2_value: string;
  metric_2_label: string;
  metric_2_sub: string;
  metric_3_value: string;
  metric_3_label: string;
  metric_3_sub: string;
  metric_4_value: string;
  metric_4_label: string;
  metric_4_sub: string;
}

export interface SiteTutoringPerksContent {
  badge: string;
  title: string;
  subtitle: string;
  perk_1_title: string;
  perk_1_desc: string;
  perk_2_title: string;
  perk_2_desc: string;
  perk_3_title: string;
  perk_3_desc: string;
  perk_4_title: string;
  perk_4_desc: string;
}

export interface SiteTutoringBottomCtaContent {
  title: string;
  subtitle: string;
  cta_primary_text: string;
  cta_whatsapp_text: string;
  whatsapp_number?: string;
}

export type BlogCategory =
  | 'AI News & Frontier Models'
  | 'Prompt Engineering & Workflows'
  | 'AI Coding & Web Dev'
  | 'AI Ethics, Safety & RLHF'
  | 'AI Jobs & Careers'
  | 'AI Products & Tools';

export interface BlogPost {
  id: string;
  slug: string;
  telemetry_id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  tldr: string[];
  content: string;
  code_snippet?: {
    language: string;
    label: string;
    code: string;
  };
  category: BlogCategory;
  tags: string[];
  author_name: string;
  author_role: string;
  author_avatar: string;
  published_at: string;
  reading_time_minutes: number;
  is_featured?: boolean;
  /** A built-in post an admin deleted: kept in the saved list so it isn't added back, never shown. */
  is_hidden?: boolean;
  thumbnail_url: string;
  related_course_slugs: string[];
}

export interface SiteContentConfig {
  hero: SiteHeroContent;
  flagship: SiteFlagshipContent;
  catalog_header: SiteCatalogHeaderContent;
  partition_gateway: SitePartitionGatewayContent;
  learning_model: SiteLearningModelContent;
  direct_tutoring: SiteDirectTutoringContent;
  testimonials: SiteTestimonialsContent;
  faq: SiteFaqContent;
  bottom_cta: SiteBottomCtaContent;
  footer: SiteFooterContent;
  tutoring_hero?: SiteTutoringHeroContent;
  tutoring_zones?: SiteTutoringZonesContent;
  tutoring_metrics?: SiteTutoringMetricsContent;
  tutoring_perks?: SiteTutoringPerksContent;
  tutoring_bottom_cta?: SiteTutoringBottomCtaContent;
  /** The free 1-month pass offer (banner, top strip and claim page) */
  free_pass?: FreePassOffer;
}

