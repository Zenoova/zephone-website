"use client";

import { useEffect } from "react";

/** Sends the visitor on to a store. The site is static files: there is no server to answer with a redirection. */
export function StoreRedirect({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
}
