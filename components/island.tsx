import { Suspense } from "react";

/**
 * Wraps an interactive section in its own Suspense boundary. The HTML is still
 * server-rendered; React hydrates each island separately and yields to the
 * browser in between, which keeps the main thread free while the page loads.
 */
export function Island({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
