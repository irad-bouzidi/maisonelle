"use client";

import { StoreSync } from "./StoreSync";
import { Toaster } from "./Toaster";

/** App-wide client providers mounted once in the root layout. */
export function Providers() {
  return (
    <>
      <StoreSync />
      <Toaster />
    </>
  );
}
