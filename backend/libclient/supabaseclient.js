
import { configDotenv } from "dotenv";
import { createClient } from "@supabase/supabase-js/dist/index.cjs";
configDotenv()

export const supabase =  createClient(process.env.SUPABASE_PUBLIC_URL,
process.env.SUPABASE_ANON_KEY
)