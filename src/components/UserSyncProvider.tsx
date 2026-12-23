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
} from "@/lib/user-sync";

interface UserSyncContextValue extends UserSyncSnapshot {
  syncNow: () => Promise<boolean>;
  linkDevice: (
    newDeviceId: string
  ) => Promise<{ ok: boolean; deviceId?: string; error?: string }>;
  restoreHardwareDevice: () => Promise<{ ok: boolean; deviceId: string }>;
}

const UserSyncContext = createContext<UserSyncContextValue>({
  deviceId: null,
  deviceLabel: "Web Browser",
  status: "idle",
  connected: false,
  lastSyncedAt: null,
  syncNow: async () => false,
  linkDevice: async () => ({ ok: false }),
  restoreHardwareDevice: async () => ({ ok: false, deviceId: "" }),
});

export function UserSyncProvider({ children }: { children: React.ReactNode }) {
  const [snap, setSnap] = useState<UserSyncSnapshot>(() =>
    getUserSyncSnapshot()
  );

  useEffect(() => {
    const onStatus = () => setSnap(getUserSyncSnapshot());
    window.addEventListener(USER_SYNC_STATUS_EVENT, onStatus);

    // Bootstrap static Device ID + MongoDB user profile on mount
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

  const linkDevice = useCallback(async (newDeviceId: string) => {
    return linkAndHydrateDeviceId(newDeviceId);
  }, []);

  const restoreHardwareDevice = useCallback(async () => {
    return restoreAndHydrateHardwareId();
  }, []);

  return (
    <UserSyncContext.Provider
      value={{
        ...snap,
        syncNow,
        linkDevice,
        restoreHardwareDevice,
      }}
    >
      {children}
    </UserSyncContext.Provider>
  );
}

export const useUserSync = () => useContext(UserSyncContext);
