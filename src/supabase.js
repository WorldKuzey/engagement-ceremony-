import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://gvzdojtlmootbkmyiepa.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2emRvanRsbW9vdGJrbXlpZXBhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwMzk3OTgsImV4cCI6MjA5NzYxNTc5OH0.e8CPCz6BlPSmU80TNqQg_rQtCBgaowQaF13mwX-FvA8";

export const supabase = createClient(supabaseUrl, supabaseKey);
