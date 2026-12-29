import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

/**
 * Client-only gate: the session lives in localStorage, so a server-side check
 * would bounce signed-in users on every hard refresh.
 */
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      // A revoked or expired session would otherwise bounce forever between
      // this gate and /login, which still sees the stale local session.
      if (error?.status === 401 || error?.status === 403) {
        await supabase.auth.signOut({ scope: "local" });
      }
      throw redirect({
        to: "/login",
        search: { redirect: location.pathname },
      });
    }
    return { user: data.user };
  },
  component: () => <Outlet />,
});
