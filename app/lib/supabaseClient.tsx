import { createClient } from "@supabase/supabase-js";

const  supabaseUrl = 'https://avcyrprkyenzsztrxzoq.supabase.co';
const  supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2Y3lycHJreWVuenN6dHJ4em9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODAwODQsImV4cCI6MjA3Nzk1NjA4NH0.eogS6XBLnHzq7K5Ym8qPtGUu0YQDSSc19s3PRGvlkE8';
export const supabase = createClient(supabaseUrl, supabaseKey);