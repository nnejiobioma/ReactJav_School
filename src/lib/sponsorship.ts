/**
 * The sponsorship (scholarship) application: its questions and the rules for
 * checking answers. Used by the form in the browser and by the server, so both
 * accept exactly the same thing.
 */

export const AGE_GROUPS = ['Under 16', '16–17', '18–24', '25–34', '35–44', '45 or older'] as const;
export const UNDER_18 = new Set<string>(['Under 16', '16–17']);

export const STUDY_LEVELS = [
  'Secondary school',
  'Finished secondary school',
  'Diploma or certificate',
  'Undergraduate (bachelor’s)',
  'Graduate',
  'Postgraduate (master’s or PhD)',
  'Not studying now',
] as const;

export const WORK_STATUSES = [
  'Student',
  'Employed full-time',
  'Employed part-time',
  'Self-employed',
  'Looking for work',
  'Other',
] as const;

export const HOURS_PER_WEEK = ['Less than 3 hours', '3–5 hours', '6–10 hours', 'More than 10 hours'] as const;

export const DEVICE_ACCESS = [
  'My own laptop or computer with reliable internet',
  'A shared or borrowed computer',
  'A phone only',
  'Limited or unreliable internet',
] as const;

export const SUPPORT_TYPES = ['Full scholarship', 'Partial scholarship'] as const;

export const NOT_SURE_COURSE = 'Not sure yet – please advise me';

export interface SponsorshipApplicationInput {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  age_group: string;
  guardian_name: string;
  guardian_contact: string;
  study_level: string;
  institution: string;
  field: string;
  work_status: string;
  course: string;
  hours_per_week: string;
  device_access: string;
  support_type: string;
  contribution: string;
  background: string;
  reason: string;
  goals: string;
  heard_from: string;
  confirm_true: boolean;
  accept_privacy: boolean;
}

export interface SponsorshipApplication extends SponsorshipApplicationInput {
  id: string;
  submitted_at: string;
  emailed: boolean;
}

export const EMPTY_APPLICATION: SponsorshipApplicationInput = {
  full_name: '', email: '', phone: '', country: '', city: '', age_group: '',
  guardian_name: '', guardian_contact: '', study_level: '', institution: '', field: '',
  work_status: '', course: '', hours_per_week: '', device_access: '', support_type: '',
  contribution: '', background: '', reason: '', goals: '', heard_from: '',
  confirm_true: false, accept_privacy: false,
};

/** Shortest and longest answers for the three written questions. */
export const ESSAY_MIN = 80;
export const ESSAY_MAX = 2500;

const SHORT_MAX = 150;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<keyof SponsorshipApplicationInput, string>>;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const oneOf = (v: string, list: readonly string[]) => list.includes(v);

/**
 * Cleans an application and checks it. Returns the cleaned answers and any
 * problems, keyed by question, written for the applicant.
 */
export function checkApplication(raw: any, courseTitles: readonly string[]): { value: SponsorshipApplicationInput; errors: Errors } {
  const value: SponsorshipApplicationInput = {
    full_name: str(raw?.full_name, SHORT_MAX),
    email: str(raw?.email, SHORT_MAX).toLowerCase(),
    phone: str(raw?.phone, 40),
    country: str(raw?.country, 80),
    city: str(raw?.city, 80),
    age_group: str(raw?.age_group, 40),
    guardian_name: str(raw?.guardian_name, SHORT_MAX),
    guardian_contact: str(raw?.guardian_contact, SHORT_MAX),
    study_level: str(raw?.study_level, 80),
    institution: str(raw?.institution, SHORT_MAX),
    field: str(raw?.field, SHORT_MAX),
    work_status: str(raw?.work_status, 40),
    course: str(raw?.course, 200),
    hours_per_week: str(raw?.hours_per_week, 40),
    device_access: str(raw?.device_access, 80),
    support_type: str(raw?.support_type, 40),
    contribution: str(raw?.contribution, 300),
    background: str(raw?.background, ESSAY_MAX),
    reason: str(raw?.reason, ESSAY_MAX),
    goals: str(raw?.goals, ESSAY_MAX),
    heard_from: str(raw?.heard_from, SHORT_MAX),
    confirm_true: raw?.confirm_true === true,
    accept_privacy: raw?.accept_privacy === true,
  };
  const minor = UNDER_18.has(value.age_group);
  if (!minor) {
    value.guardian_name = '';
    value.guardian_contact = '';
  }

  const e: Errors = {};
  if (value.full_name.length < 2) e.full_name = 'Enter your full name.';
  if (!EMAIL_RE.test(value.email)) e.email = 'Enter an email address we can reply to.';
  if (value.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone or WhatsApp number, with the country code.';
  // Checked in the order the questions appear on the form
  if (!oneOf(value.age_group, AGE_GROUPS)) e.age_group = 'Choose your age group.';
  if (value.country.length < 2) e.country = 'Enter your country.';
  if (minor && value.guardian_name.length < 2) e.guardian_name = 'Enter your parent or guardian’s name.';
  if (minor && value.guardian_contact.length < 5) e.guardian_contact = 'Enter your parent or guardian’s email or phone number.';
  if (!oneOf(value.study_level, STUDY_LEVELS)) e.study_level = 'Choose your study level.';
  if (!oneOf(value.work_status, WORK_STATUSES)) e.work_status = 'Choose what you do now.';
  if (value.field.length < 2) e.field = 'Tell us what you study or what work you do.';
  if (value.course !== NOT_SURE_COURSE && !courseTitles.includes(value.course)) e.course = 'Choose a course, or “Not sure yet”.';
  if (!oneOf(value.hours_per_week, HOURS_PER_WEEK)) e.hours_per_week = 'Choose how much time you have each week.';
  if (!oneOf(value.device_access, DEVICE_ACCESS)) e.device_access = 'Choose how you will get online.';
  if (!oneOf(value.support_type, SUPPORT_TYPES)) e.support_type = 'Choose the support you are asking for.';
  for (const k of ['background', 'reason', 'goals'] as const) {
    if (value[k].length < ESSAY_MIN) e[k] = `Please write at least ${ESSAY_MIN} characters (a few sentences).`;
  }
  if (!value.confirm_true) e.confirm_true = 'Please confirm your answers are true.';
  if (!value.accept_privacy) e.accept_privacy = 'Please agree to the Privacy Policy so we can keep your application.';
  return { value, errors: e };
}

/** The questions in order with readable labels, for the email and any later view. */
export const APPLICATION_LABELS: Array<[keyof SponsorshipApplicationInput, string]> = [
  ['full_name', 'Full name'],
  ['email', 'Email'],
  ['phone', 'Phone / WhatsApp'],
  ['country', 'Country'],
  ['city', 'City or state'],
  ['age_group', 'Age group'],
  ['guardian_name', 'Parent or guardian'],
  ['guardian_contact', 'Parent or guardian contact'],
  ['study_level', 'Study level'],
  ['institution', 'School or institution'],
  ['field', 'Field of study or work'],
  ['work_status', 'What they do now'],
  ['course', 'Course wanted'],
  ['hours_per_week', 'Time each week'],
  ['device_access', 'Computer and internet'],
  ['support_type', 'Support asked for'],
  ['contribution', 'What they can pay towards it'],
  ['background', 'Background'],
  ['reason', 'Why they need a scholarship'],
  ['goals', 'What they will do with it'],
  ['heard_from', 'Heard about ReactJav from'],
];
