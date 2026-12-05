import { DEMO_SESSION_TOKEN, isServerDemoMode } from "./demo";

interface SupabaseUser {
  id?: string;
  email?: string | null;
}

function getAllowedEmails(): Set<string> {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || process.env.ADMIN_EMAIL || "";
  return new Set(
    raw
      .split(",")
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean)
  );
}

/**
 * Verifies that a Supabase access token belongs to an authorized admin user.
 * Fails closed: requires a valid Supabase user AND either a match in
 * ADMIN_ALLOWED_EMAILS / ADMIN_EMAIL or a matching row in public.admin_users.
 */
export async function verifyAdminAccessToken(
  accessToken: string | null | undefined
): Promise<boolean> {
  if (isServerDemoMode() && accessToken === DEMO_SESSION_TOKEN) {
    return true;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!accessToken || !supabaseUrl || !supabaseAnonKey) {
    return false;
  }

  try {
    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!userResponse.ok) {
      return false;
    }

    const user = (await userResponse.json().catch(() => null)) as SupabaseUser | null;
    if (!user?.id) {
      return false;
    }

    const allowedEmails = getAllowedEmails();
    if (allowedEmails.size > 0) {
      const normalizedEmail = (user.email ?? "").trim().toLowerCase();
      if (normalizedEmail && allowedEmails.has(normalizedEmail)) {
        return true;
      }
    }

    const adminCheckUrl = `${supabaseUrl}/rest/v1/admin_users?user_id=eq.${encodeURIComponent(
      user.id
    )}&select=user_id&limit=1`;

    const adminResponse = await fetch(adminCheckUrl, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!adminResponse.ok) {
      return false;
    }

    const rows = (await adminResponse.json().catch(() => [])) as Array<{
      user_id?: string;
    }>;

    return Array.isArray(rows) && rows.some((row) => row.user_id === user.id);
  } catch {
    return false;
  }
}
