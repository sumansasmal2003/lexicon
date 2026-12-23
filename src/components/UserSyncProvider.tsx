"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  USER_SYNC_STATUS_EVENT,
  UserSyncSnapshot,
  flushPendingUserSync,
  getUserSyncSnapshot,
  hydrateUserFromCloud,
  linkAndHydrateDeviceId,
  restoreAndHydrateHardwareId,
  syncFullLocalStateToCloud,
  updateDeviceSyncPin,
} from "@/lib/user-sync";

interface UserSyncContextValue extends UserSyncSnapshot {
  syncNow: () => Promise<boolean>;
  linkDevice: (
    newDeviceId: string,
    pin?: string
  ) => Promise<{
    ok: boolean;
    deviceId?: string;
    pinRequired?: boolean;
    error?: string;
  }>;
  restoreHardwareDevice: () => Promise<{ ok: boolean; deviceId: string }>;
  setSyncPin: (
    newPin: string | null,
    currentPin?: string
  ) => Promise<{ ok: boolean; hasSyncPin?: boolean; error?: string }>;
}

const UserSyncContext = createContext<UserSyncContextValue>({
  deviceId: null,
  deviceLabel: "Web Browser",
  status: "idle",
  connected: false,
  hasSyncPin: false,
  pinLocked: false,
  lastSyncedAt: null,
  syncNow: async () => false,
  linkDevice: async () => ({ ok: false }),
  restoreHardwareDevice: async () => ({ ok: false, deviceId: "" }),
  setSyncPin: async () => ({ ok: false }),
});

export function UserSyncProvider({ children }: { children: React.ReactNode }) {
  const [snap, setSnap] = useState<UserSyncSnapshot>(() =>
    getUserSyncSnapshot()
  );

  useEffect(() => {
    const onStatus = () => setSnap(getUserSyncSnapshot());
    window.addEventListener(USER_SYNC_STATUS_EVENT, onStatus);

    const bootTimer = window.setTimeout(() => {
      void hydrateUserFromCloud();
    }, 0);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        void flushPendingUserSync(true);
      }
    };
    const onPageHide = () => {
      void flushPendingUserSync(true);
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.clearTimeout(bootTimer);
      window.removeEventListener(USER_SYNC_STATUS_EVENT, onStatus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  const syncNow = useCallback(async () => {
    const res = await syncFullLocalStateToCloud("merge");
    return res.ok;
  }, []);

  const linkDevice = useCallback(async (newDeviceId: string, pin?: string) => {
    return linkAndHydrateDeviceId(newDeviceId, pin);
  }, []);

  const restoreHardwareDevice = useCallback(async () => {
    return restoreAndHydrateHardwareId();
  }, []);

  const setSyncPin = useCallback(
    async (newPin: string | null, currentPin?: string) => {
      return updateDeviceSyncPin(newPin, currentPin);
    },
    []
  );

  return (
    <UserSyncContext.Provider
      value={{
        ...snap,
        syncNow,
        linkDevice,
        restoreHardwareDevice,
        setSyncPin,
      }}
    >
      {children}
    </UserSyncContext.Provider>
  );
}

export const useUserSync = () => useContext(UserSyncContext);
