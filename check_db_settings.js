const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Read live credentials from .env.local
const envPath = path.join(__dirname, '.env.local');
let supabaseUrl = '';
let supabaseKey = '';

try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const urlMatch = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/);
  const keyMatch = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/);
  
  if (urlMatch) supabaseUrl = urlMatch[1].trim();
  if (keyMatch) supabaseKey = keyMatch[1].trim();
} catch (e) {
  console.error("Failed to read credentials file.", e);
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSettings() {
  console.log("Checking live settings row in Supabase database...");
  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      throw error;
    }
    console.log("\n--- Live Settings Table Content ---");
    console.log(JSON.stringify(data, null, 2));
    console.log("-----------------------------------\n");
  } catch (err) {
    console.error("Failed to retrieve settings:", err.message || err);
  }
}

checkSettings();
