import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isAdminProtected, verifyAdminRequest } from "../admin-auth";

describe("Admin Auth Constant-Time Verification", () => {
  it("accepts matching x-admin-secret and Authorization Bearer tokens", () => {
    const prevSecret = process.env.ADMIN_SECRET;
    try {
      process.env.ADMIN_SECRET = "super-secret-passcode-123";
      assert.equal(isAdminProtected(), true);

      const reqHeader = new Request("http://localhost/api/admin/users", {
        headers: { "x-admin-secret": "super-secret-passcode-123" },
      });
      assert.equal(verifyAdminRequest(reqHeader), true);

      const reqBearer = new Request("http://localhost/api/admin/users", {
        headers: { Authorization: "Bearer super-secret-passcode-123" },
      });
      assert.equal(verifyAdminRequest(reqBearer), true);

      const reqWrong = new Request("http://localhost/api/admin/users", {
        headers: { "x-admin-secret": "wrong-passcode" },
      });
      assert.equal(verifyAdminRequest(reqWrong), false);
    } finally {
      if (prevSecret === undefined) delete process.env.ADMIN_SECRET;
      else process.env.ADMIN_SECRET = prevSecret;
    }
  });
});
