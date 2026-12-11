import test from "node:test";
import assert from "node:assert/strict";
import { isRegistered } from "../src/domain/attendance.ts";
test("attendance rules", () =>
  assert.equal(isRegistered(["Ana"], "ana"), true));
