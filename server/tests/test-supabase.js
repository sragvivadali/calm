/**
 * Test Supabase connection. Run from server/: node scripts/test-supabase.js
 */
import { supabase } from "../lib/supabase.js";

async function main() {
  console.log("Testing Supabase connection...\n");

  try {
    // Minimal query to verify connection and auth
    const { data, error } = await supabase.from("users").select("id").limit(1);

    if (error) {
      if (
        error.code === "42P01" ||
        error.message?.includes("does not exist") ||
        error.message?.includes("schema cache")
      ) {
        console.log("✅ Database is connected.");
        console.log("   Tables not created yet — run the migrations in Supabase SQL Editor (see server/README.md).\n");
        return;
      }
      throw error;
    }

    console.log("✅ Database is connected.");
    console.log("   Table 'users' exists. Row count (sample):", data?.length ?? 0, "\n");
  } catch (err) {
    console.error("❌ Connection failed:", err.message);
    if (err.message?.includes("SUPABASE_URL") || err.message?.includes("env")) {
      console.error("   Check that .env has SUPABASE_URL and one of: SUPABASE_SERVICE_ROLE_KEY, SUPABASE_ANON_KEY, or SUPABASE_PWD.");
    } else if (err.status === 401 || err.message?.includes("Invalid API key") || err.message?.includes("JWT")) {
      console.error("   The key in .env is not a valid Supabase API key.");
      console.error("   Use the anon or service_role key (long JWT) from:");
      console.error("   Supabase Dashboard → your project → Project Settings → API.");
      console.error("   (SUPABASE_PWD is often the database password; the client needs the API key.)");
    }
    process.exit(1);
  }
}

main();
