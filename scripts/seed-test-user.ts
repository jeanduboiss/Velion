/**
 * Seed script: Create test admin user
 *
 * Run with: pnpm tsx scripts/seed-test-user.ts
 *
 * Creates testuser@test.com / test123password as super admin
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!

async function main() {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.error("Missing SUPABASE env vars. Run with: pnpm dotenv -e .env.local -- pnpm tsx scripts/seed-test-user.ts")
    process.exit(1)
  }

  console.log("Creating test user: testuser@test.com / test123password")

  // 1. Create user via Supabase Admin API
  const createRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
      apikey: SERVICE_ROLE_KEY,
    },
    body: JSON.stringify({
      email: "testuser@test.com",
      password: "test123password",
      email_confirm: true,
      user_metadata: { full_name: "Test Admin" },
    }),
  })

  let userId: string

  if (!createRes.ok) {
    const errData = await createRes.json()
    if (errData.msg?.includes("already been registered")) {
      console.log("User already exists, looking up...")
      const listRes = await fetch(
        `${SUPABASE_URL}/auth/v1/admin/users?page=1&per_page=100`,
        {
          headers: {
            Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
            apikey: SERVICE_ROLE_KEY,
          },
        }
      )
      const listData = await listRes.json()
      const existing = listData.users?.find(
        (u: { email: string }) => u.email === "testuser@test.com"
      )
      if (!existing) {
        console.error("Could not find existing user")
        process.exit(1)
      }
      userId = existing.id
      console.log("Found user:", userId)
    } else {
      console.error("Error creating user:", JSON.stringify(errData, null, 2))
      process.exit(1)
    }
  } else {
    const userData = await createRes.json()
    userId = userData.id
    console.log("User created:", userId)
    // Wait for trigger to create profile
    await new Promise((r) => setTimeout(r, 2000))
  }

  // 2. Make the user admin
  const updateRes = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        apikey: SERVICE_ROLE_KEY,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ role: "admin", is_client: true }),
    }
  )

  if (updateRes.ok) {
    console.log("SUCCESS: testuser@test.com is now admin + client")
    console.log("Login: testuser@test.com / test123password")
  } else {
    const errText = await updateRes.text()
    console.error("Error setting admin role:", errText)
  }
}

main().catch(console.error)
