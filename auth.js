"use strict";

(function initializeOdisha360Auth() {
  const config = window.ODISHA360_SUPABASE_CONFIG || {};
  const url = typeof config.url === "string" ? config.url.trim().replace(/\/+$/, "") : "";
  const anonKey = typeof config.anonKey === "string" ? config.anonKey.trim() : "";
  const DEMO_STORAGE_KEY = "odisha360:demoUser";

  const hasSupabaseClient = Boolean(url && anonKey && typeof window.supabase?.createClient === "function");
  const client = hasSupabaseClient
    ? (window.odisha360Supabase || window.supabase.createClient(url, anonKey, {
        auth: {
          flowType: "pkce",
          autoRefreshToken: true,
          detectSessionInUrl: true,
          persistSession: true
        }
      }))
    : null;

  if (client) {
    window.odisha360Supabase = client;
  }

  function readDemoUser() {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && parsed.id ? parsed : null;
    } catch {
      return null;
    }
  }

  function writeDemoUser(user) {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(user));
      return true;
    } catch {
      return false;
    }
  }

  function clearDemoUser() {
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
  }

  async function probeSupabaseAuth() {
    if (!url || !anonKey) {
      return { ok: false, message: "Supabase configuration is missing." };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(`${url}/auth/v1/settings`, {
        method: "GET",
        headers: { apikey: anonKey },
        signal: controller.signal
      });
      if (!response.ok) {
        return { ok: false, message: `Status ${response.status}` };
      }
      const settings = await response.json().catch(() => ({}));
      if (settings?.external && settings.external.google === false) {
        return { ok: false, message: "Google provider disabled" };
      }
      return { ok: true };
    } catch {
      return { ok: false, message: "Supabase unreachable" };
    } finally {
      clearTimeout(timer);
    }
  }

  window.odisha360Auth = {
    client,

    getDemoUser: readDemoUser,

    signInDemo({ name, email } = {}) {
      const cleanName = String(name || "").trim() || "Odisha Explorer";
      const cleanEmail = String(email || "").trim() || "explorer@odisha360.local";
      const user = {
        id: "local-demo-user",
        email: cleanEmail,
        isDemo: true,
        user_metadata: {
          full_name: cleanName,
          name: cleanName
        },
        identities: [{ provider: "local-demo", provider_id: cleanEmail }]
      };
      writeDemoUser(user);
      return { data: { session: { user, isDemo: true } }, error: null };
    },

    async signInWithGoogle(redirectTo) {
      if (!/^https?:$/.test(window.location.protocol) || !client) {
        return { fallback: true };
      }

      const probe = await probeSupabaseAuth();
      if (!probe.ok) {
        return { fallback: true, reason: probe.message };
      }

      return client.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: { prompt: "select_account" }
        }
      });
    },

    async getSession() {
      if (client) {
        try {
          const result = await client.auth.getSession();
          if (result?.data?.session) {
            return result;
          }
        } catch (error) {
          console.warn("Could not read Supabase session:", error);
        }
      }
      const demoUser = readDemoUser();
      if (demoUser) {
        return { data: { session: { user: demoUser, isDemo: true } }, error: null };
      }
      return { data: { session: null }, error: null };
    },

    async signOut() {
      clearDemoUser();
      if (client) {
        try {
          return await client.auth.signOut();
        } catch (error) {
          console.warn("Supabase sign-out failed; local session cleared:", error);
        }
      }
      return { error: null };
    }
  };
})();
