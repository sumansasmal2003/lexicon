import { NextResponse, connection } from "next/server";
import { checkRateLimitAsync, rateLimitResponse } from "@/lib/rate-limit";
import {
  getOrCreateDeviceUser,
  isValidDeviceId,
  resetDeviceUserProgress,
  setDeviceSyncPin,
  updateDeviceUserState,
} from "@/lib/user-state-db";
import type { DeviceSyncMode, DeviceUserPatch } from "@/lib/user-state-types";

function extractDeviceId(req: Request, url?: URL): string {
  const fromHeader = req.headers.get("x-device-id")?.trim();
  if (fromHeader) return fromHeader;
  if (url) {
    const fromQuery = url.searchParams.get("deviceId")?.trim();
    if (fromQuery) return fromQuery;
  }
  return "";
}

function extractDeviceLabel(req: Request): string | undefined {
  const label = req.headers.get("x-device-label")?.trim();
  return label ? label.slice(0, 80) : undefined;
}

function extractDevicePin(req: Request): string | undefined {
  const pin = req.headers.get("x-device-pin")?.trim();
  return pin || undefined;
}

export async function GET(req: Request) {
  await connection();
  const url = new URL(req.url);
  const deviceId = extractDeviceId(req, url);

  if (!isValidDeviceId(deviceId)) {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid or missing deviceId." },
      { status: 400 }
    );
  }

  const rl = await checkRateLimitAsync(req, "user-state-get", 90, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  const result = await getOrCreateDeviceUser(
    deviceId,
    extractDeviceLabel(req),
    extractDevicePin(req)
  );
  if (!result.ok) {
    const status = result.pinRequired ? 401 : result.connected ? 500 : 503;
    return NextResponse.json(result, { status });
  }
  return NextResponse.json(result);
}

export async function PUT(req: Request) {
  await connection();
  const url = new URL(req.url);

  const rl = await checkRateLimitAsync(req, "user-state-put", 120, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  let body: {
    deviceId?: string;
    deviceLabel?: string;
    mode?: DeviceSyncMode;
    patch?: DeviceUserPatch;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const deviceId =
    extractDeviceId(req, url) || String(body.deviceId ?? "").trim();
  if (!isValidDeviceId(deviceId)) {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid or missing deviceId." },
      { status: 400 }
    );
  }

  const patch = body.patch;
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    return NextResponse.json(
      { ok: false, connected: false, error: "Missing patch object." },
      { status: 400 }
    );
  }

  const mode: DeviceSyncMode = body.mode === "merge" ? "merge" : "replace";
  const label = extractDeviceLabel(req) || body.deviceLabel;

  const result = await updateDeviceUserState(
    deviceId,
    patch,
    mode,
    label,
    extractDevicePin(req)
  );
  if (!result.ok) {
    const status = result.pinRequired ? 401 : result.connected ? 500 : 503;
    return NextResponse.json(result, { status });
  }
  return NextResponse.json(result);
}

export async function PATCH(req: Request) {
  await connection();
  const url = new URL(req.url);

  const rl = await checkRateLimitAsync(req, "user-state-pin", 15, 5 * 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  let body: {
    deviceId?: string;
    currentPin?: string;
    newPin?: string | null;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const deviceId =
    extractDeviceId(req, url) || String(body.deviceId ?? "").trim();
  if (!isValidDeviceId(deviceId)) {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid or missing deviceId." },
      { status: 400 }
    );
  }

  const currentPin = body.currentPin ?? extractDevicePin(req);
  const newPin =
    body.newPin === null || body.newPin === ""
      ? null
      : String(body.newPin ?? "").trim();

  const result = await setDeviceSyncPin(
    deviceId,
    currentPin,
    newPin,
    extractDeviceLabel(req)
  );
  if (!result.ok) {
    const status = result.pinRequired ? 401 : result.connected ? 400 : 503;
    return NextResponse.json(result, { status });
  }
  return NextResponse.json(result);
}

export async function DELETE(req: Request) {
  await connection();
  const url = new URL(req.url);
  const deviceId = extractDeviceId(req, url);

  if (!isValidDeviceId(deviceId)) {
    return NextResponse.json(
      { ok: false, connected: false, error: "Invalid or missing deviceId." },
      { status: 400 }
    );
  }

  const rl = await checkRateLimitAsync(req, "user-state-delete", 20, 60_000);
  if (!rl.allowed) return rateLimitResponse(rl);

  const result = await resetDeviceUserProgress(deviceId, extractDevicePin(req));
  if (!result.ok) {
    const status = result.pinRequired ? 401 : result.connected ? 500 : 503;
    return NextResponse.json(result, { status });
  }
  return NextResponse.json(result);
}
