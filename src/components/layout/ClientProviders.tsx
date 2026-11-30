"use client";

import { type ReactNode } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "./SmoothScroll";

/* Dynamic import cursor/grain to avoid SSR issues */
const EditorialSpotlightCursor = dynamic(() => import("@/components/effects/EditorialSpotlightCursor"), {
  ssr: false,
});
const GrainOverlay = dynamic(() => import("@/components/effects/GrainOverlay"), {
  ssr: false,
});

/**
 * Client-side providers wrapper.
 * Contains SmoothScroll, EditorialSpotlightCursor, GrainOverlay.
 */
export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <EditorialSpotlightCursor />
      <GrainOverlay />
      {children}
    </SmoothScroll>
  );
}
