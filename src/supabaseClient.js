import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yqafwjpvunosyqemmgsu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxYWZ3anB2dW5vc3lxZW1tZ3N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0MjEyMzAsImV4cCI6MjA4NTk5NzIzMH0.RA65LvkLD8S0-JbJe7nhkPWfqaR6ic-FcO5-HNvQtyQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
