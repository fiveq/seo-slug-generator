'use strict';

const { generateSlug, validateSlug } = require('../slugify');

describe('generateSlug', () => {
  it('converts a simple title to a slug', () => {
    expect(generateSlug('Hello World')).toBe('hello-world');
  });

  it('converts to lowercase', () => {
    expect(generateSlug('My AWESOME Post')).toBe('my-awesome-post');
  });

  it('replaces spaces with hyphens', () => {
    expect(generateSlug('hello beautiful world')).toBe('hello-beautiful-world');
  });

  it('removes special characters', () => {
    expect(generateSlug('Hello, World! How are you?')).toBe('hello-world-how-are-you');
  });

  it('handles accented characters', () => {
    expect(generateSlug('Café Résumé')).toBe('cafe-resume');
  });

  it('handles a variety of accented characters', () => {
    expect(generateSlug('El Niño Jalapeño')).toBe('el-nino-jalapeno');
  });

  it('collapses multiple spaces into a single hyphen', () => {
    expect(generateSlug('hello    world')).toBe('hello-world');
  });

  it('collapses multiple hyphens into a single hyphen', () => {
    expect(generateSlug('hello---world')).toBe('hello-world');
  });

  it('trims leading and trailing whitespace', () => {
    expect(generateSlug('  hello world  ')).toBe('hello-world');
  });

  it('removes leading and trailing hyphens after processing', () => {
    expect(generateSlug('--hello-world--')).toBe('hello-world');
  });

  it('handles mixed special characters and spaces', () => {
    expect(generateSlug('Hello & World @ 2024!')).toBe('hello-world-2024');
  });

  it('preserves numbers in the title', () => {
    expect(generateSlug('Top 10 JavaScript Tips')).toBe('top-10-javascript-tips');
  });

  it('returns an empty string for empty input', () => {
    expect(generateSlug('')).toBe('');
  });

  it('returns an empty string for non-string input', () => {
    expect(generateSlug(null)).toBe('');
    expect(generateSlug(undefined)).toBe('');
    expect(generateSlug(42)).toBe('');
  });

  it('returns an empty string when input is only special characters', () => {
    expect(generateSlug('!@#$%^&*()')).toBe('');
  });

  it('handles tabs and newlines as whitespace', () => {
    expect(generateSlug('hello\tworld\nnow')).toBe('hello-world-now');
  });
});

describe('validateSlug', () => {
  it('accepts a valid slug', () => {
    const result = validateSlug('my-valid-slug');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('accepts a single word slug', () => {
    const result = validateSlug('hello');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('accepts a slug with numbers', () => {
    const result = validateSlug('top-10-tips');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('accepts a slug at exactly the maximum length', () => {
    const slug = 'a-' + 'b'.repeat(98);
    expect(slug.length).toBe(100);
    const result = validateSlug(slug);
    expect(result.isValid).toBe(true);
  });

  it('rejects an empty string', () => {
    const result = validateSlug('');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Slug must be a non-empty string');
  });

  it('rejects non-string input', () => {
    expect(validateSlug(null).isValid).toBe(false);
    expect(validateSlug(undefined).isValid).toBe(false);
    expect(validateSlug(123).isValid).toBe(false);
  });

  it('rejects uppercase characters', () => {
    const result = validateSlug('My-Slug');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Slug must contain only lowercase alphanumeric characters and hyphens'
    );
  });

  it('rejects spaces in the slug', () => {
    const result = validateSlug('my slug');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Slug must contain only lowercase alphanumeric characters and hyphens'
    );
  });

  it('rejects special characters', () => {
    const result = validateSlug('my_slug!');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Slug must contain only lowercase alphanumeric characters and hyphens'
    );
  });

  it('rejects consecutive hyphens', () => {
    const result = validateSlug('my--slug');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Slug must not contain consecutive hyphens');
  });

  it('rejects a leading hyphen', () => {
    const result = validateSlug('-my-slug');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Slug must not start or end with a hyphen');
  });

  it('rejects a trailing hyphen', () => {
    const result = validateSlug('my-slug-');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Slug must not start or end with a hyphen');
  });

  it('rejects a slug that exceeds maximum length', () => {
    const longSlug = 'a'.repeat(101);
    const result = validateSlug(longSlug);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      'Slug exceeds maximum length of 100 characters'
    );
  });

  it('returns multiple errors for multiple violations', () => {
    const result = validateSlug('--My Slug!!--');
    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(2);
  });
});
