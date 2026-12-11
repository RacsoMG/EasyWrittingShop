import { z } from 'zod';

/** Company inbox: shown on the site and the destination of every contact-form submission. */
export const COMPANY_CONTACT_EMAIL = 'paretso@yahoo.com';

/**
 * FormSubmit relays a JSON POST to the inbox in the URL, so the site needs no backend or
 * database. The very first submission triggers a one-time activation email to the inbox;
 * messages are delivered only after that link is clicked.
 * Override with VITE_CONTACT_ENDPOINT (e.g. FormSubmit's hashed alias, to hide the address).
 */
export const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${COMPANY_CONTACT_EMAIL}`;

export const ACADEMIC_LEVELS = {
  college: 'College',
  undergraduate: 'Undergraduate',
  postgraduate: 'Postgraduate',
  doctoral: 'Doctoral',
};

export const SERVICES = {
  research_paper: 'Research Paper',
  thesis: 'Thesis Writing',
  dissertation: 'Dissertation Support',
  literature_review: 'Literature Review',
  data_analysis: 'Data Analysis',
  editing: 'Academic Editing',
  other: 'Other',
};

export const EMPTY_CONTACT_FORM = {
  name: '',
  email: '',
  phone: '',
  academicLevel: '',
  service: '',
  message: '',
};

// Letters from any alphabet plus the separators real names use (O'Brien, Jean-Luc, J. R.).
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;
// Digits with the usual formatting characters, optional leading +.
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;
// E.164 allows at most 15 digits; fewer than 7 cannot be a reachable number.
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_DIGITS = 15;
const MESSAGE_MIN_LENGTH = 20;
const MESSAGE_MAX_LENGTH = 5000;

const countDigits = (value) => value.replace(/\D/g, '').length;

const requiredChoice = (options, message) =>
  z.string().refine((value) => Object.hasOwn(options, value), { message });

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Full name is required.')
    .min(2, 'Full name must be at least 2 characters.')
    .max(100, 'Full name must be at most 100 characters.')
    .regex(NAME_PATTERN, 'Full name can only contain letters, spaces, apostrophes, dots and hyphens.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address is too long.')
    .email('Enter a valid email address, e.g. name@example.com.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required.')
    .regex(PHONE_PATTERN, 'Phone number can only contain digits, spaces, +, -, ( and ).')
    .refine((value) => countDigits(value) >= PHONE_MIN_DIGITS, 'Phone number is too short.')
    .refine((value) => countDigits(value) <= PHONE_MAX_DIGITS, 'Phone number is too long.'),
  academicLevel: requiredChoice(ACADEMIC_LEVELS, 'Select your academic level.'),
  service: requiredChoice(SERVICES, 'Select the service you need.'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required.')
    .min(MESSAGE_MIN_LENGTH, `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`)
    .max(MESSAGE_MAX_LENGTH, `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`),
});

/**
 * Validates contact-form input.
 *
 * @param {Record<string, string>} values Raw form values.
 * @returns {{ isValid: true, data: Record<string, string> } | { isValid: false, errors: Record<string, string> }}
 *   Trimmed data when valid, otherwise the first error message per field.
 */
export function validateContactForm(values) {
  const result = contactFormSchema.safeParse(values);
  if (result.success) {
    return { isValid: true, data: result.data };
  }
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    errors[field] ??= issue.message;
  }
  return { isValid: false, errors };
}

/**
 * Validates one field, for live feedback while the visitor corrects it.
 *
 * @param {string} field Field name in the schema.
 * @param {string} value Raw value.
 * @returns {string | undefined} Error message, or undefined when valid.
 */
export function validateContactField(field, value) {
  const result = contactFormSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0].message;
}

/**
 * Emails a validated submission to the company inbox.
 *
 * @param {Record<string, string>} data Output of validateContactForm.
 * @param {typeof fetch} [fetchImpl] Injected for tests.
 * @throws {Error} When the relay is unreachable or rejects the message.
 */
export async function sendContactMessage(data, fetchImpl = fetch) {
  const response = await fetchImpl(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `New contact request: ${SERVICES[data.service]} (${data.name})`,
      _replyto: data.email,
      _template: 'table',
      _captcha: 'false',
      Name: data.name,
      Email: data.email,
      Phone: data.phone,
      'Academic level': ACADEMIC_LEVELS[data.academicLevel],
      Service: SERVICES[data.service],
      Message: data.message,
    }),
  });

  const body = await response.json().catch(() => ({}));
  // FormSubmit answers 200 with success "false" (a string) for some failures, so check both.
  if (!response.ok || String(body.success) !== 'true') {
    throw new Error(body.message || `Contact relay responded with status ${response.status}`);
  }
}
