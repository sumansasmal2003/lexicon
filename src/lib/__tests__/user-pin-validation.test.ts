import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  hashSyncPin,
  isValidDeviceId,
  isValidSyncPin,
  verifySyncPin,
} from "../user-state-db";

describe("Device ID & Sync PIN Cryptography", () => {
  it("validates static Device ID format strictly", () => {
    assert.equal(isValidDeviceId("dev_0123456789abcdef0123"), true);
    assert.equal(isValidDeviceId("short"), false);
    assert.equal(isValidDeviceId("bad id with spaces!"), false);
  });

  it("validates 4-6 digit numeric Sync PINs", () => {
    assert.equal(isValidSyncPin("1234"), true);
    assert.equal(isValidSyncPin("908172"), true);
    assert.equal(isValidSyncPin("123"), false);
    assert.equal(isValidSyncPin("12ab"), false);
  });

  it("hashes and verifies Sync PINs with unique per-user salt", () => {
    const h1 = hashSyncPin("4829");
    const h2 = hashSyncPin("4829");
    assert.notEqual(h1, h2);
    assert.equal(verifySyncPin("4829", h1), true);
    assert.equal(verifySyncPin("4829", h2), true);
    assert.equal(verifySyncPin("0000", h1), false);
    assert.equal(verifySyncPin("", h1), false);
    assert.equal(verifySyncPin("4829", "malformed-hash"), false);
  });
});
