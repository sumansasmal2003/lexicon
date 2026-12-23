import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildQrSvgPath, encodeQrMatrix } from "../qr-svg";

describe("Pure TypeScript QR Code SVG Encoder", () => {
  it("generates valid square matrices across V1 to V8 payload lengths", () => {
    const payloads = [
      "hello",
      "dev_0123456789abcdef0123",
      "http://localhost:3000/?linkDevice=dev_0123456789abcdef0123",
      "https://lexicon-grammar.vercel.app/?linkDevice=dev_a1b2c3d4e5f67890abcd&extra=v7-alignment-check-payload-0123456789",
    ];

    for (const p of payloads) {
      const mat = encodeQrMatrix(p);
      const n = mat.length;
      assert.ok(n >= 21 && (n - 17) % 4 === 0);
      assert.equal(mat[0].length, n);
      // Top-left finder top-left corner & center must be dark
      assert.equal(mat[0][0], true);
      assert.equal(mat[3][3], true);
      // Fixed dark module at (size - 8, 8)
      assert.equal(mat[n - 8][8], true);

      const svg = buildQrSvgPath(mat, 4);
      assert.equal(svg.size, n + 8);
      assert.equal(svg.viewBox, `0 0 ${n + 8} ${n + 8}`);
      assert.ok(svg.pathData.startsWith("M"));
    }
  });

  it("is deterministic for identical payloads", () => {
    const url = "https://lexicon.app/?linkDevice=dev_abcdef1234567890abcd";
    const a = buildQrSvgPath(encodeQrMatrix(url));
    const b = buildQrSvgPath(encodeQrMatrix(url));
    assert.equal(a.pathData, b.pathData);
  });
});
