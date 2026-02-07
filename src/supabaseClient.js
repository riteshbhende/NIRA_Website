import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qzodkeyzwvskhbjsveti.supabase.co';
const supabaseAnonKey = 'sb_publishable_Z9nHWW1Jeitx8LaSx6dnUQ_KjpjK0Be';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
