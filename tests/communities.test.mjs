import assert from "node:assert/strict";
import test from "node:test";
import { millions } from "../src/data/communities.ts";

// Member counts are shown rounded down, so the site never claims more than
// LinkedIn shows (#81).
test("millions() rounds down to one decimal", () => {
  assert.equal(millions(8_132_994), "8.1M+");
  assert.equal(millions(1_099_999), "1M+");
  assert.equal(millions(2_800_000), "2.8M+");
});

test("millions() with no decimals rounds down to whole millions", () => {
  assert.equal(millions(8_932_994, 0), "8M+");
});
