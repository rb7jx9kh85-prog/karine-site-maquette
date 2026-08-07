import type { ReactNode } from "react";

/**
 * Templates remount on every navigation, unlike layouts. Wrapping pages here
 * replays the entrance animation each time the visitor changes route.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
