import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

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

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).json({ error: "Not found." });
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const accessToken = getBearerToken(req);

  if (!accessToken) {
    return res.status(401).json({ error: "Missing admin bearer token." });
  }

  const { url, anonKey } = getPublicSupabaseConfig();

  if (!url || !anonKey) {
    return res.status(500).json({ error: "Missing public Supabase auth configuration." });
  }

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.auth.getUser(accessToken);

  if (error || !data.user?.email) {
    return res.status(401).json({
      ok: false,
      reason: "invalid_session",
      sessionEmail: null,
      allowedEmails: getAllowedAdminEmails(),
    });
  }

  const sessionEmail = data.user.email.toLowerCase();
  const allowedEmails = getAllowedAdminEmails();
  const isAllowed = allowedEmails.includes(sessionEmail);

  return res.status(200).json({
    ok: isAllowed,
    reason: isAllowed ? "allowed" : "not_allowlisted",
    sessionEmail,
    allowedEmails,
  });
}
