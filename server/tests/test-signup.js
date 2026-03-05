/**
 * Test Supabase Auth sign-up connection from the server.
 * Run from server/: node scripts/test-signup.js
 * Or: npm run test:signup
 *
 * Set TEST_SIGNUP_EMAIL in .env (e.g. you+calmtest@gmail.com) so Supabase
 * accepts the address. Some domains like example.com are rejected.
 */
import { supabase } from "../lib/supabase.js";

async function main() {
  const testEmail = process.env.TEST_SIGNUP_EMAIL;
  const testPassword = process.env.TEST_SIGNUP_PASSWORD || "test-password-min-6-chars";

  if (!testEmail) {
    console.log("Sign-up connection test");
    console.log("");
    console.log("Set TEST_SIGNUP_EMAIL in .env (e.g. you+calmtest@gmail.com), then run:");
    console.log("  npm run test:signup");
    console.log("");
    process.exit(1);
  }

  console.log("Testing Supabase Auth sign-up connection...\n");

  try {
    const { data, error } = await supabase.auth.signUp({
      email: testEmail,
      password: testPassword,
      options: { data: { full_name: "Sign-up test" } },
    });

    if (error) {
      console.error("❌ Sign-up failed:", error.message);
      if (error.message?.includes("Invalid API key") || error.status === 401) {
        console.error("   Use SUPABASE_ANON_KEY or SUPABASE_SERVICE_ROLE_KEY (JWT) in .env, not the database password.");
      }
      process.exit(1);
    }

    console.log("✅ Sign-up connection OK.");
    console.log("   User id:", data.user?.id ?? "(none)");
    console.log("   Email:", data.user?.email);
    if (data.user && !data.session) {
      console.log("   (Email confirmation may be required in Supabase Dashboard → Auth → Providers.)");
    }
    console.log("");
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

main();
