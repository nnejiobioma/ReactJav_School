/**
 * Job applications on the Careers page: the open roles, the questions, and
 * the rules for checking answers. Used by the form in the browser and by the
 * server, so both accept exactly the same thing.
 *
 * To add or close a role, edit OPEN_ROLES and ROLE_CHOICES.
 */

export interface OpenRole {
  id: 'tutor' | 'instructor';
  title: string;
  type: string;
  summary: string;
  duties: string[];
  looking_for: string[];
}

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'tutor',
    title: '1-on-1 Tutor',
    type: 'Part-time · Remote',
    summary:
      'Teach live online lessons to one learner at a time on our Direct Tutoring tracks, from Scratch and Python for children to AI skills for working adults.',
    duties: [
      'Run one-hour live lessons over video, following the track’s lesson plan and instructor guide.',
      'Adapt each lesson to the learner’s pace, and set short practice between lessons.',
      'Record attendance and progress, and keep parents up to date for younger learners.',
    ],
    looking_for: [
      'Strong, hands-on skills in at least one of our track subjects.',
      'A patient, clear way of explaining things, in good spoken English.',
      'Some teaching, tutoring or mentoring experience. Experience with children is needed for the children’s tracks.',
      'A computer with a webcam and microphone, and reliable internet.',
    ],
  },
  {
    id: 'instructor',
    title: 'Course Instructor',
    type: 'Part-time · Remote',
    summary:
      'Support learners on our self-paced AI courses: answer their questions, and help keep lessons, quizzes and final tests accurate and up to date.',
    duties: [
      'Answer students’ lesson questions clearly and kindly, usually in writing.',
      'Review lessons, quizzes and final tests, and fix or suggest updates when tools and facts change.',
      'Share ideas for new lessons and courses based on what students ask.',
    ],
    looking_for: [
      'Solid knowledge of practical AI: for example prompting, data annotation, large language models, AI tools or Python.',
      'Clear, friendly written English.',
      'Care for accuracy, and the habit of checking facts.',
      'Teaching, training or mentoring experience is a plus.',
    ],
  },
];

export const ROLE_CHOICES = ['1-on-1 Tutor', 'Course Instructor', 'Both roles'] as const;
export const TUTOR_AGE_GROUPS = ['Children (5–10)', 'Pre-teens and teens (11–17)', 'Adults'] as const;
export const HOURS_PER_WEEK = ['Up to 5 hours', '5–10 hours', '10–20 hours', 'More than 20 hours'] as const;

export const wantsTutoring = (role: string) => role === '1-on-1 Tutor' || role === 'Both roles';
export const wantsInstructing = (role: string) => role === 'Course Instructor' || role === 'Both roles';

export interface CareerApplicationInput {
  role: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  tracks: string[];
  age_groups: string[];
  expertise: string;
  experience: string;
  motivation: string;
  hours_per_week: string;
  availability: string;
  profile_url: string;
  heard_from: string;
  confirm_true: boolean;
  accept_privacy: boolean;
}

export interface CareerApplication extends CareerApplicationInput {
  id: string;
  submitted_at: string;
  emailed: boolean;
}

export const EMPTY_CAREER_APPLICATION: CareerApplicationInput = {
  role: '', full_name: '', email: '', phone: '', country: '', city: '',
  tracks: [], age_groups: [], expertise: '', experience: '', motivation: '',
  hours_per_week: '', availability: '', profile_url: '', heard_from: '',
  confirm_true: false, accept_privacy: false,
};

export const EXPERIENCE_MIN = 80;
export const MOTIVATION_MIN = 40;
export const ESSAY_MAX = 2500;

const SHORT_MAX = 150;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type CareerErrors = Partial<Record<keyof CareerApplicationInput, string>>;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const list = (v: unknown, allowed: readonly string[]) =>
  Array.isArray(v) ? Array.from(new Set(v.filter((x): x is string => typeof x === 'string' && allowed.includes(x)))) : [];

/** A link to a profile or portfolio: http(s) only, or empty. */
export function cleanProfileUrl(v: unknown): string | null {
  const s = str(v, 300);
  if (!s) return '';
  const withScheme = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(withScheme);
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || !u.hostname.includes('.')) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/**
 * Cleans an application and checks it. Returns the cleaned answers and any
 * problems, keyed by question in the order they appear on the form.
 */
export function checkCareerApplication(raw: any, trackNames: readonly string[]): { value: CareerApplicationInput; errors: CareerErrors } {
  const role = str(raw?.role, 40);
  const profile = cleanProfileUrl(raw?.profile_url);
  const value: CareerApplicationInput = {
    role,
    full_name: str(raw?.full_name, SHORT_MAX),
    email: str(raw?.email, SHORT_MAX).toLowerCase(),
    phone: str(raw?.phone, 40),
    country: str(raw?.country, 80),
    city: str(raw?.city, 80),
    tracks: wantsTutoring(role) ? list(raw?.tracks, trackNames) : [],
    age_groups: wantsTutoring(role) ? list(raw?.age_groups, TUTOR_AGE_GROUPS) : [],
    expertise: wantsInstructing(role) ? str(raw?.expertise, 500) : '',
    experience: str(raw?.experience, ESSAY_MAX),
    motivation: str(raw?.motivation, ESSAY_MAX),
    hours_per_week: str(raw?.hours_per_week, 40),
    availability: str(raw?.availability, 300),
    profile_url: profile ?? str(raw?.profile_url, 300),
    heard_from: str(raw?.heard_from, SHORT_MAX),
    confirm_true: raw?.confirm_true === true,
    accept_privacy: raw?.accept_privacy === true,
  };

  const e: CareerErrors = {};
  if (!(ROLE_CHOICES as readonly string[]).includes(role)) e.role = 'Choose the role you are applying for.';
  if (value.full_name.length < 2) e.full_name = 'Enter your full name.';
  if (!EMAIL_RE.test(value.email)) e.email = 'Enter an email address we can reply to.';
  if (value.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone or WhatsApp number, with the country code.';
  if (value.country.length < 2) e.country = 'Enter your country.';
  if (profile === null) e.profile_url = 'Enter a full web address, such as https://www.linkedin.com/in/your-name, or leave it empty.';
  if (wantsTutoring(role) && !value.tracks.length) e.tracks = 'Choose at least one track you could teach.';
  if (wantsTutoring(role) && !value.age_groups.length) e.age_groups = 'Choose at least one age group.';
  if (wantsInstructing(role) && value.expertise.length < 3) e.expertise = 'Tell us which AI or coding topics you know best.';
  if (value.experience.length < EXPERIENCE_MIN) e.experience = `Please write at least ${EXPERIENCE_MIN} characters (a few sentences).`;
  if (value.motivation.length < MOTIVATION_MIN) e.motivation = `Please write at least ${MOTIVATION_MIN} characters.`;
  if (!(HOURS_PER_WEEK as readonly string[]).includes(value.hours_per_week)) e.hours_per_week = 'Choose how many hours a week you could work.';
  if (value.availability.length < 5) e.availability = 'Tell us which days and times usually suit you.';
  if (!value.confirm_true) e.confirm_true = 'Please confirm your answers are true.';
  if (!value.accept_privacy) e.accept_privacy = 'Please agree to the Privacy Policy so we can keep your application.';
  return { value, errors: e };
}

/** The answers in order with readable labels, for the email to the team. */
export const CAREER_LABELS: Array<[keyof CareerApplicationInput, string]> = [
  ['role', 'Role'],
  ['full_name', 'Full name'],
  ['email', 'Email'],
  ['phone', 'Phone / WhatsApp'],
  ['country', 'Country'],
  ['city', 'City or state'],
  ['tracks', 'Tracks they could teach'],
  ['age_groups', 'Age groups'],
  ['expertise', 'Topics they know best'],
  ['experience', 'Experience'],
  ['motivation', 'Why ReactJav'],
  ['hours_per_week', 'Hours a week'],
  ['availability', 'Days and times'],
  ['profile_url', 'Profile or portfolio'],
  ['heard_from', 'Heard about ReactJav from'],
];
