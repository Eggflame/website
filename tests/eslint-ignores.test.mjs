import assert from "node:assert/strict";
import test from "node:test";
import { ESLint } from "eslint";

// Worktrees live in .worktrees/ (see the guidelines skill); linting the main
// checkout must not lint them too.
test("ESLint skips worktrees under .worktrees/", async () => {
  const eslint = new ESLint({ cwd: new URL("..", import.meta.url).pathname });
  assert.equal(
    await eslint.isPathIgnored(".worktrees/some-branch/src/pages/index.ts"),
    true,
  );
  assert.equal(await eslint.isPathIgnored("src/pages/index.ts"), false);
});
