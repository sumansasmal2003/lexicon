/**
 * Zero-dependency ISO/IEC 18004 QR Code encoder (Versions 1–10, Error Correction M, Byte mode).
 * Produces crisp monochrome SVG path data for cross-device linking without external services.
 */

interface VersionSpec {
  totalCodewords: number;
  ecPerBlock: number;
  groups: readonly (readonly [number, number])[];
  alignCenters: readonly number[];
}

const VERSION_M_SPECS: Record<number, VersionSpec> = {
  1: { totalCodewords: 26, ecPerBlock: 10, groups: [[1, 16]], alignCenters: [] },
  2: { totalCodewords: 44, ecPerBlock: 16, groups: [[1, 28]], alignCenters: [6, 18] },
  3: { totalCodewords: 70, ecPerBlock: 26, groups: [[1, 44]], alignCenters: [6, 22] },
  4: { totalCodewords: 100, ecPerBlock: 18, groups: [[2, 32]], alignCenters: [6, 26] },
  5: { totalCodewords: 134, ecPerBlock: 24, groups: [[2, 43]], alignCenters: [6, 30] },
  6: { totalCodewords: 172, ecPerBlock: 16, groups: [[4, 27]], alignCenters: [6, 34] },
  7: { totalCodewords: 196, ecPerBlock: 18, groups: [[4, 31]], alignCenters: [6, 22, 38] },
  8: { totalCodewords: 242, ecPerBlock: 22, groups: [[2, 38], [2, 39]], alignCenters: [6, 24, 42] },
  9: { totalCodewords: 292, ecPerBlock: 22, groups: [[3, 36], [2, 37]], alignCenters: [6, 26, 46] },
  10: { totalCodewords: 346, ecPerBlock: 26, groups: [[4, 43], [1, 44]], alignCenters: [6, 28, 50] },
};

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: number[], degree: number): number[] {
  const gen = rsGenerator(degree);
  const res = [...data, ...new Array<number>(degree).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

function getFormatBits(mask: number): number {
  // EC Level M = 0b00
  const data = (0b00 << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) {
    rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function getVersionBits(version: number): number {
  let rem = version;
  for (let i = 0; i < 12; i++) {
    rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
  }
  return (version << 12) | rem;
}

function maskCondition(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function computePenalty(mat: boolean[][], size: number): number {
  let score = 0;
  for (let r = 0; r < size; r++) {
    let run = 1;
    for (let c = 1; c < size; c++) {
      if (mat[r][c] === mat[r][c - 1]) {
        run += 1;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let c = 0; c < size; c++) {
    let run = 1;
    for (let r = 1; r < size; r++) {
      if (mat[r][c] === mat[r - 1][c]) {
        run += 1;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = mat[r][c];
      if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
        score += 3;
      }
    }
  }
  return score;
}

export function encodeQrMatrix(text: string): boolean[][] {
  const raw = new TextEncoder().encode(text);
  let chosenVersion = 0;
  for (let v = 1; v <= 10; v++) {
    const spec = VERSION_M_SPECS[v];
    const dataCap = spec.groups.reduce((s, [cnt, dc]) => s + cnt * dc, 0);
    const headerBits = 4 + (v <= 9 ? 8 : 16);
    if (headerBits + raw.length * 8 <= dataCap * 8) {
      chosenVersion = v;
      break;
    }
  }
  if (chosenVersion === 0) {
    throw new Error("Payload exceeds QR V1–V10 (EC-M) capacity.");
  }

  const spec = VERSION_M_SPECS[chosenVersion];
  const dataCap = spec.groups.reduce((s, [cnt, dc]) => s + cnt * dc, 0);

  const bits: number[] = [];
  const pushBits = (val: number, nbits: number) => {
    for (let i = nbits - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(raw.length, chosenVersion <= 9 ? 8 : 16);
  for (let i = 0; i < raw.length; i++) {
    pushBits(raw[i], 8);
  }
  pushBits(0, Math.min(4, dataCap * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    codewords.push(v);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (codewords.length < dataCap) {
    codewords.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let offset = 0;
  for (const [cnt, dc] of spec.groups) {
    for (let k = 0; k < cnt; k++) {
      const blk = codewords.slice(offset, offset + dc);
      offset += dc;
      dataBlocks.push(blk);
      ecBlocks.push(rsRemainder(blk, spec.ecPerBlock));
    }
  }

  const finalBytes: number[] = [];
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) finalBytes.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      finalBytes.push(blk[i]);
    }
  }

  const size = 17 + 4 * chosenVersion;
  const modules: boolean[][] = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false)
  );
  const isFunc: boolean[][] = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false)
  );

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      modules[r][c] = dark;
      isFunc[r][c] = true;
    }
  };

  const drawFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r >= 0 && r < size && c >= 0 && c < size) {
          const inPat = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inPat &&
            (dr === 0 ||
              dr === 6 ||
              dc === 0 ||
              dc === 6 ||
              (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Alignment patterns (skip only the 3 corner finder zones)
  for (const r of spec.alignCenters) {
    for (const c of spec.alignCenters) {
      const inTL = r <= 8 && c <= 8;
      const inTR = r <= 8 && c >= size - 9;
      const inBL = r >= size - 9 && c <= 8;
      if (inTL || inTR || inBL) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFunc(r + dr, c + dc, dark);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
    if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
  }

  // Reserve format info + fixed dark module
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, size - 1 - i, false);
    setFunc(size - 1 - i, 8, false);
  }
  setFunc(size - 8, 8, true);

  // Version info for V >= 7
  if (chosenVersion >= 7) {
    const vbits = getVersionBits(chosenVersion);
    for (let i = 0; i < 18; i++) {
      const bit = ((vbits >> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  // Zig-zag data placement
  let bitIdx = 0;
  const totalBits = finalBytes.length * 8;
  let up = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col -= 1;
    for (let step = 0; step < size; step++) {
      const row = up ? size - 1 - step : step;
      for (const dc of [0, -1]) {
        const c = col + dc;
        if (!isFunc[row][c]) {
          let dark = false;
          if (bitIdx < totalBits) {
            dark =
              ((finalBytes[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx += 1;
          }
          modules[row][c] = dark;
        }
      }
    }
    up = !up;
  }

  const coords1: [number, number][] = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  const coords2: [number, number][] = [
    [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
    [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
    [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
    [8, size - 3], [8, size - 2], [8, size - 1],
  ];

  let bestMat: boolean[][] | null = null;
  let bestScore = Number.MAX_SAFE_INTEGER;

  for (let mask = 0; mask < 8; mask++) {
    const cand = modules.map((row) => [...row]);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && maskCondition(mask, r, c)) {
          cand[r][c] = !cand[r][c];
        }
      }
    }
    const fbits = getFormatBits(mask);
    for (let i = 0; i < 15; i++) {
      const bit = ((fbits >> (14 - i)) & 1) === 1;
      const [r1, c1] = coords1[i];
      const [r2, c2] = coords2[i];
      cand[r1][c1] = bit;
      cand[r2][c2] = bit;
    }
    const score = computePenalty(cand, size);
    if (score < bestScore) {
      bestScore = score;
      bestMat = cand;
    }
  }

  return bestMat ?? modules;
}

export function buildQrSvgPath(
  matrix: boolean[][],
  quietZone = 4
): { viewBox: string; size: number; pathData: string } {
  const n = matrix.length;
  const total = n + quietZone * 2;
  const parts: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) {
        parts.push(`M${c + quietZone} ${r + quietZone}h1v1h-1z`);
      }
    }
  }
  return {
    viewBox: `0 0 ${total} ${total}`,
    size: total,
    pathData: parts.join(""),
  };
}
