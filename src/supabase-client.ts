import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  'https://jvogmlzzjjjdzpeqgjfg.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2b2dtbHp6ampqZHpwZXFnamZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMTA5NjQsImV4cCI6MjA3NjY4Njk2NH0.TwOo_1jKQLZf-U4fgym__uOIYXR9f-NprhBGfbN8gTQ'
);
