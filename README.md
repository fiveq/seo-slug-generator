# SEO Slug Generator

A utility library for generating SEO-friendly URL slugs. Provides functions for slug creation, validation, and management.

## Setup

```bash
git clone <repo-url>
cd seo-slug-generator
npm install
```

Open the project in Cursor.

## Running Tests

```bash
npm test
```

## Break and Verify

A good way to prove your tests are actually protecting the code:

1. Run `npm test` and see everything pass
2. Go into `src/slugify.js` and intentionally break something (delete a line, change a condition, remove a regex)
3. Run `npm test` again — the relevant test should fail with a clear error that tells you exactly what broke
4. Revert your change (`Cmd+Z` or `git checkout`) and confirm the tests pass again

If you break production code and no test fails, that's a gap in your test coverage.
