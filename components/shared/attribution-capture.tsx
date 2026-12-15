"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, syncAttributionWithConsent } from "@/lib/attribution";

/**
 * Reads gclid / UTM parameters whenever the route changes and stores them only once the
 * visitor allows advertising storage. Renders nothing.
 */
export function AttributionCapture() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("consent-saved", syncAttributionWithConsent);
    return () => window.removeEventListener("consent-saved", syncAttributionWithConsent);
  }, []);

  return null;
}
