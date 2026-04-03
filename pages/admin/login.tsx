import { Box, Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import SiteHeader from "../../components/SiteHeader";
import { SECTION_ALT_BG } from "../../lib/brand";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";

type LoginState = "idle" | "submitting";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<LoginState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [debugAuth, setDebugAuth] = useState<{
    reason?: string;
    sessionEmail?: string | null;
    allowedEmails?: string[];
  } | null>(null);

  const reasonMessage = useMemo(() => {
    if (router.query.reason === "auth") {
      return "Please sign in with an approved admin account.";
    }

    return null;
  }, [router.query.reason]);

  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase.auth.getSession();
        const accessToken = data.session?.access_token;

        if (!accessToken) {
          return;
        }

        const response = await fetch("/api/admin/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (response.ok && isMounted) {
          router.replace("/admin");
        }
      } catch {
        // Ignore and keep the user on the login page.
      }
    }

    checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);
    setDebugAuth(null);

    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (loginError || !data.session?.access_token) {
        setError(loginError?.message || "Unable to sign in.");
        setStatus("idle");
        return;
      }

      const response = await fetch("/api/admin/me", {
        headers: {
          Authorization: `Bearer ${data.session.access_token}`,
        },
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(payload?.error || "This account is not allowed to access the admin portal.");

        try {
          const debugResponse = await fetch("/api/admin/debug-auth", {
            headers: {
              Authorization: `Bearer ${data.session.access_token}`,
            },
          });

          if (debugResponse.ok) {
            const debugPayload = (await debugResponse.json()) as {
              reason?: string;
              sessionEmail?: string | null;
              allowedEmails?: string[];
            };
            setDebugAuth(debugPayload);
          }
        } catch {
          // No-op: keep primary error shown.
        }

        await supabase.auth.signOut();
        setStatus("idle");
        return;
      }

      router.replace("/admin");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to sign in.");
      setStatus("idle");
    }
  }

  return (
    <Box bg="white" minH="100vh" fontFamily="'Plus Jakarta Sans', sans-serif">
      <SiteHeader />

      <Box py={{ base: 12, md: 18 }} bg={SECTION_ALT_BG}>
        <Container maxW="4xl" px={{ base: 5, md: 8 }}>
          <Box
            maxW="560px"
            mx="auto"
            bg="white"
            border="1px solid"
            borderColor="blackAlpha.100"
            borderRadius="28px"
            boxShadow="0 24px 40px rgba(15, 23, 42, 0.08)"
            overflow="hidden"
          >
            <Box px={{ base: 6, md: 8 }} py={{ base: 8, md: 10 }}>
              <Stack gap={3} mb={8}>
                <Text
                  fontSize="0.78rem"
                  letterSpacing="0.16em"
                  textTransform="uppercase"
                  fontWeight={800}
                  color="#1E4FA3"
                >
                  Admin Login
                </Text>
                <Heading fontFamily="'Sora', sans-serif" fontWeight={800} color="#0f172a" size="xl">
                  Sign in to the Enkode admin portal
                </Heading>
                <Text color="gray.600">
                  Use your approved Supabase admin account. Access is checked again on every write action.
                </Text>
              </Stack>

              <form onSubmit={handleSubmit}>
                <Stack gap={5}>
                  <label className="admin-field">
                    <span className="admin-label">Email</span>
                    <input
                      className="admin-input"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className="admin-field">
                    <span className="admin-label">Password</span>
                    <div className="password-wrap">
                      <input
                        className="admin-input"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        autoComplete="current-password"
                        placeholder="Your password"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword((current) => !current)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </label>

                  {reasonMessage ? <Text color="#b45309">{reasonMessage}</Text> : null}
                  {error ? <Text color="#b91c1c">{error}</Text> : null}
                  {debugAuth ? (
                    <Box className="debug-box">
                      <Text className="debug-title">Auth Debug (dev only)</Text>
                      <Text className="debug-line">
                        Session email: <strong>{debugAuth.sessionEmail || "-"}</strong>
                      </Text>
                      <Text className="debug-line">
                        Allowlisted: <strong>{(debugAuth.allowedEmails || []).join(", ") || "-"}</strong>
                      </Text>
                      <Text className="debug-line">
                        Reason: <strong>{debugAuth.reason || "-"}</strong>
                      </Text>
                    </Box>
                  ) : null}

                  <Button
                    type="submit"
                    bg="#16335B"
                    color="white"
                    h="48px"
                    borderRadius="full"
                    fontWeight={700}
                    _hover={{ bg: "#102748" }}
                    loading={status === "submitting"}
                  >
                    Sign In
                  </Button>
                </Stack>
              </form>
            </Box>
          </Box>
        </Container>
      </Box>

      <style jsx>{`
        .admin-field {
          display: grid;
          gap: 10px;
        }

        .admin-label {
          font-size: 0.84rem;
          font-weight: 700;
          color: #334155;
        }

        .admin-input {
          width: 100%;
          border-radius: 16px;
          border: 1px solid rgba(15, 23, 42, 0.12);
          background: #ffffff;
          padding: 14px 16px;
          font: inherit;
          color: #0f172a;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
        }

        .admin-input:focus {
          outline: none;
          border-color: rgba(30, 79, 163, 0.36);
          box-shadow: 0 0 0 3px rgba(30, 79, 163, 0.1);
        }

        .password-wrap {
          position: relative;
        }

        .password-wrap .admin-input {
          padding-right: 74px;
        }

        .password-toggle {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          border: 1px solid rgba(15, 23, 42, 0.14);
          background: #f8fafc;
          color: #0f172a;
          border-radius: 10px;
          height: 32px;
          min-width: 56px;
          padding: 0 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .debug-box {
          border: 1px solid rgba(15, 23, 42, 0.12);
          border-radius: 14px;
          padding: 12px 14px;
          background: rgba(248, 250, 252, 0.92);
        }

        .debug-title {
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 800;
          color: #1e4fa3;
          margin-bottom: 6px;
        }

        .debug-line {
          color: #334155;
          font-size: 0.9rem;
        }
      `}</style>
    </Box>
  );
}
