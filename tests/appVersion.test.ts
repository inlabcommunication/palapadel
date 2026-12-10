import test from "node:test";
import assert from "node:assert/strict";
import { isNewBuildAvailable } from "../src/lib/appVersion.ts";

test("la barra Aggiorna compare solo se online c'è una versione diversa", () => {
  assert.equal(isNewBuildAvailable("abc", { buildId: "def" }), true);
  assert.equal(isNewBuildAvailable("abc", { buildId: "abc" }), false);
  assert.equal(isNewBuildAvailable("abc", null), false);
  assert.equal(isNewBuildAvailable("abc", { buildId: "" }), false);
  assert.equal(isNewBuildAvailable("abc", "def"), false);
  assert.equal(isNewBuildAvailable("", { buildId: "def" }), false);
});
