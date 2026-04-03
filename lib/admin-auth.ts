import type { NextApiRequest } from "next";
import { createClient } from "@supabase/supabase-js";

export type AdminUser = {
  id: string;
  email: string;
};

export type AdminAuthResult =
  | { ok: true; user: AdminUser }
  | { ok: false; status: number; message: string };

function getAllowedAdminEmails() {
  const raw = process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || "";

  return raw
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

function getPublicSupabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  };
}

function getBearerToken(req: NextApiRequest) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return null;
  }

  return header.slice("Bearer ".length).trim() || null;
}

export async function verifyAdminAccessToken(accessToken: string): Promise<AdminAuthResult> {
  const { url, anonKey } = getPublicSupabaseConfig();

  if (!url || !anonKey) {
    return {
      ok: false,
      status: 500,
      message: "Missing public Supabase auth configuration.",
    };
  }

  const allowedEmails = getAllowedAdminEmails();

  if (!allowedEmails.length) {
    return {
      ok: false,
      status: 500,
      message: "Missing ADMIN_EMAILS configuration.",
    };
  }

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.auth.getUser(accessToken);

  if (error || !data.user?.email) {
    return {
      ok: false,
      status: 401,
      message: "Invalid or expired admin session.",
    };
  }

  const email = data.user.email.toLowerCase();

  if (!allowedEmails.includes(email)) {
    return {
      ok: false,
      status: 403,
      message: "This user is not allowed to access the admin portal.",
    };
  }

  return {
    ok: true,
    user: {
      id: data.user.id,
      email,
    },
  };
}

export async function authenticateAdminRequest(req: NextApiRequest): Promise<AdminAuthResult> {
  const accessToken = getBearerToken(req);

  if (!accessToken) {
    return {
      ok: false,
      status: 401,
      message: "Missing admin bearer token.",
    };
  }

  return verifyAdminAccessToken(accessToken);
}
