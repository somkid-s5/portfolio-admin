import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { Database } from "./database.types"
import { isDemoMode } from "./demo"
import { createDemoSupabaseClient } from "./demoSandbox"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://demo.invalid"
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "demo-key"

export const supabase: SupabaseClient<Database> = isDemoMode()
  ? (createDemoSupabaseClient() as unknown as SupabaseClient<Database>)
  : createClient<Database>(supabaseUrl, supabaseAnonKey)
