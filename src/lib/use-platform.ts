"use client";

import { useSyncExternalStore } from "react";

import { detectPlatform, type Platform } from "@/lib/device";

const subscribe = () => () => {};

/** The device of the visitor. `null` while the page is rendered on the server and during hydration: the markup then stays neutral. */
export function usePlatform(): Platform | null {
  return useSyncExternalStore(
    subscribe,
    () => detectPlatform({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints }),
    () => null,
  );
}
