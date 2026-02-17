# SEO Slug Generator

A utility library for generating SEO-friendly URL slugs. Provides functions for slug creation, validation, and management.

## Setup

```bash
git clone https://github.com/fiveq/seo-slug-generator.git
cd seo-slug-generator
npm install
```

Open the project in Cursor.

## Running Tests

```bash
npm test
```

---

## Session Exercises

### Exercise 1: See the existing tests

Run `npm test` and look at what passes. Open `src/__tests__/slugify.test.js` and read through the tests — notice the style, how they're organized, and what they cover.

### Exercise 2: Break and Verify

Prove the existing tests actually protect the code:

1. Run `npm test` and see everything pass
2. Open `src/slugify.js` and intentionally break the lowercase logic in the `generateSlug` function — for example, comment out or remove the `.toLowerCase()` step
3. Run `npm test` again — watch the relevant test fail with a clear, specific error
4. Revert your change (`Cmd+Z` or `git checkout -- .`) and confirm the tests pass again

If you break production code and no test fails, that's a gap in your test coverage.

### Exercise 3: Generate tests for untested code

Some functions in `src/slugify.js` don't have any tests yet.

1. Open `src/slugify.js` and pick a function that isn't covered in the test file
2. Ask the Cursor agent to write tests for it — try something like: *"Write tests for the `enforceMaxLength` function following the patterns in the existing test file"*
3. Review what the agent generates — does it cover edge cases? Does it match the style of the existing tests?
4. Run `npm test` and see if everything passes
5. Try the Break and Verify pattern on your new tests to make sure they're meaningful

### Exercise 4: Let the tests surprise you

Write tests for **all** the remaining untested functions. Run them. If any test fails, don't assume the test is wrong — read the failure message carefully and look at the production code. Tests can find bugs you didn't know were there.

### Exercise 5: Git as a safety net

Practice using git through the agent to checkpoint your work:

1. After each exercise, ask the agent to commit your changes
2. If you don't like what the agent generated, ask it to revert to the last commit
3. Try asking the agent to show you a diff of what changed
