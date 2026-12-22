import { z } from "zod";

// Disable zod's eval-based JIT (and its `Function("")` feature probe) so the
// strict Content-Security-Policy (no 'unsafe-eval') is never violated.
z.config({ jitless: true });

export { z };
