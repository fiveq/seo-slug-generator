'use strict';

/**
 * Common English stop words to strip from slugs for conciseness.
 */
const STOP_WORDS = [
  'a', 'an', 'the', 'and', 'or', 'but', 'is', 'are', 'was', 'were',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as',
  'into', 'through', 'during', 'before', 'after', 'above', 'below',
  'between', 'out', 'off', 'over', 'under', 'again', 'further',
  'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how',
  'all', 'each', 'every', 'both', 'few', 'more', 'most', 'other',
  'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so',
  'than', 'too', 'very', 'just', 'because', 'about', 'this', 'that',
  'these', 'those', 'it', 'its', 'has', 'have', 'had', 'do', 'does',
  'did', 'will', 'would', 'shall', 'should', 'may', 'might', 'must',
  'can', 'could', 'be', 'been', 'being', 'which', 'what', 'who',
  'whom',
];

/** Maximum recommended slug length for SEO purposes. */
const MAX_SLUG_LENGTH = 100;

/**
 * Converts a page title into a URL-safe slug.
 *
 * Handles spaces, special characters, unicode/accented characters,
 * multiple consecutive hyphens, and leading/trailing whitespace.
 *
 * @param {string} title - The page title to convert.
 * @returns {string} A URL-safe slug.
 *
 * @example
 * generateSlug('Hello World!')    // => 'hello-world'
 * generateSlug('Café Résumé')     // => 'cafe-resume'
 */
function generateSlug(title) {
  if (typeof title !== 'string') {
    return '';
  }

  return title
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncates a slug to a maximum character length while respecting
 * word boundaries. Will not cut a slug in the middle of a word.
 *
 * @param {string} slug - The slug to truncate.
 * @param {number} maxLength - The maximum allowed length.
 * @returns {string} The truncated slug, cut at a word boundary.
 *
 * @example
 * enforceMaxLength('my-awesome-blog-post', 12) // => 'my-awesome'
 */
function enforceMaxLength(slug, maxLength) {
  if (typeof slug !== 'string' || !slug) {
    return '';
  }

  if (typeof maxLength !== 'number' || maxLength <= 0) {
    return '';
  }

  if (slug.length <= maxLength) {
    return slug;
  }

  const truncated = slug.slice(0, maxLength);
  const lastHyphen = truncated.lastIndexOf('-');

  if (lastHyphen <= 0) {
    return truncated;
  }

  return truncated.slice(0, lastHyphen);
}

/**
 * Removes common English stop words from a slug to keep URLs concise.
 * If removing stop words would result in an empty slug, the original
 * slug is returned unchanged.
 *
 * @param {string} slug - The slug to process.
 * @returns {string} The slug with stop words removed.
 *
 * @example
 * stripStopWords('the-art-of-coding') // => 'art-coding'
 */
function stripStopWords(slug) {
  if (typeof slug !== 'string' || !slug) {
    return '';
  }

  const words = slug.split('-');
  const filtered = words.filter((word) => !STOP_WORDS.includes(word));

  if (filtered.length === 0) {
    return slug;
  }

  return filtered.join('-');
}

/**
 * Checks a slug against an array of existing slugs and appends a
 * numeric suffix if a duplicate is found (e.g., my-post-2, my-post-3).
 *
 * @param {string} slug - The proposed slug.
 * @param {string[]} existingSlugs - Array of slugs already in use.
 * @returns {string} A unique slug, with numeric suffix if necessary.
 *
 * @example
 * detectDuplicateSlug('my-post', ['my-post'])              // => 'my-post-2'
 * detectDuplicateSlug('my-post', ['my-post', 'my-post-2']) // => 'my-post-3'
 */
function detectDuplicateSlug(slug, existingSlugs) {
  if (!Array.isArray(existingSlugs) || typeof slug !== 'string' || !slug) {
    return slug || '';
  }

  if (!existingSlugs.includes(slug)) {
    return slug;
  }

  let suffix = 2;

  existingSlugs.forEach((existing) => {
    if (existing === `${slug}-${suffix}`) {
      suffix++;
    }
  });

  return `${slug}-${suffix}`;
}

/**
 * Validates whether a slug follows SEO best practices.
 *
 * Rules checked:
 * - Only lowercase alphanumeric characters and hyphens
 * - No consecutive hyphens
 * - No leading or trailing hyphens
 * - Within the maximum recommended length
 * - Not empty
 *
 * @param {string} slug - The slug to validate.
 * @returns {{ isValid: boolean, errors: string[] }} Validation result.
 *
 * @example
 * validateSlug('my-valid-slug')   // => { isValid: true, errors: [] }
 * validateSlug('My--Bad Slug!')   // => { isValid: false, errors: [...] }
 */
function validateSlug(slug) {
  const errors = [];

  if (typeof slug !== 'string' || slug.length === 0) {
    return { isValid: false, errors: ['Slug must be a non-empty string'] };
  }

  if (slug.length > MAX_SLUG_LENGTH) {
    errors.push(`Slug exceeds maximum length of ${MAX_SLUG_LENGTH} characters`);
  }

  if (/[^a-z0-9-]/.test(slug)) {
    errors.push('Slug must contain only lowercase alphanumeric characters and hyphens');
  }

  if (/--/.test(slug)) {
    errors.push('Slug must not contain consecutive hyphens');
  }

  if (slug.startsWith('-') || slug.endsWith('-')) {
    errors.push('Slug must not start or end with a hyphen');
  }

  return { isValid: errors.length === 0, errors };
}

/**
 * Converts a slug back into a human-readable title by replacing
 * hyphens with spaces and capitalizing each word.
 *
 * @param {string} slug - The slug to convert.
 * @returns {string} A title-cased string.
 *
 * @example
 * slugToTitle('my-blog-post') // => 'My Blog Post'
 */
function slugToTitle(slug) {
  if (typeof slug !== 'string' || !slug) {
    return '';
  }

  return slug
    .split('-')
    .map((word) => {
      if (word.length === 0) return '';
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .filter((word) => word.length > 0)
    .join(' ');
}

/**
 * Scores how relevant a slug is to a set of target keywords.
 * Returns a value between 0 (no keywords found) and 1 (all keywords found).
 *
 * @param {string} slug - The slug to evaluate.
 * @param {string[]} keywords - Target keywords to look for.
 * @returns {number} A relevance score from 0 to 1.
 *
 * @example
 * compareSlugRelevance('best-javascript-frameworks', ['javascript', 'frameworks']) // => 1
 * compareSlugRelevance('best-javascript-frameworks', ['javascript', 'python'])     // => 0.5
 */
function compareSlugRelevance(slug, keywords) {
  if (typeof slug !== 'string' || !slug || !Array.isArray(keywords) || keywords.length === 0) {
    return 0;
  }

  const slugWords = slug.toLowerCase().split('-');
  const matchCount = keywords.filter((keyword) =>
    slugWords.includes(keyword.toLowerCase())
  ).length;

  return matchCount / keywords.length;
}

/**
 * Creates a redirect mapping between an old slug and a new slug.
 * Validates both slugs and returns a structured redirect object.
 * Returns null if no redirect is needed (slugs are identical).
 *
 * @param {string} oldSlug - The original slug being replaced.
 * @param {string} newSlug - The new slug to redirect to.
 * @returns {{ from: string, to: string, status: number, error: string|null } | null}
 *
 * @example
 * sanitizeRedirectSlug('old-post', 'new-post')
 * // => { from: 'old-post', to: 'new-post', status: 301, error: null }
 */
function sanitizeRedirectSlug(oldSlug, newSlug) {
  if (typeof oldSlug !== 'string' || typeof newSlug !== 'string') {
    return { from: null, to: null, status: null, error: 'Both slugs must be strings' };
  }

  if (!oldSlug || !newSlug) {
    return { from: oldSlug || null, to: newSlug || null, status: null, error: 'Both slugs must be non-empty' };
  }

  if (oldSlug === newSlug) {
    return null;
  }

  const oldValidation = validateSlug(oldSlug);
  const newValidation = validateSlug(newSlug);

  if (!newValidation.isValid) {
    return {
      from: oldSlug,
      to: newSlug,
      status: null,
      error: `Invalid new slug: ${newValidation.errors.join(', ')}`,
    };
  }

  return {
    from: oldSlug,
    to: newSlug,
    status: 301,
    error: oldValidation.isValid
      ? null
      : `Warning: old slug is malformed: ${oldValidation.errors.join(', ')}`,
  };
}

module.exports = {
  generateSlug,
  enforceMaxLength,
  stripStopWords,
  detectDuplicateSlug,
  validateSlug,
  slugToTitle,
  compareSlugRelevance,
  sanitizeRedirectSlug,
  STOP_WORDS,
  MAX_SLUG_LENGTH,
};
