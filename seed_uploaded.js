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
  console.error("Failed to read .env.local credentials file.", e);
  process.exit(1);
}

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('placeholder')) {
  console.error("Missing or placeholder Supabase credentials in .env.local. Please make sure live credentials are set up.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const customProducts = [
  {
    id: 'c1178195-8669-42b7-a36c-2f9b2d8e4001',
    name: 'Grape Fusion Coordinating Set',
    price: 1199,
    description: 'Look stunning together in our Grape Fusion Coordinates. Features a beautiful purple cotton tunic top with elegant white printed patterns for her, paired with a matching rich purple solid cotton button-down shirt for him. Soft, breathable, and designed for anniversaries and dates.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/media__1781958689814.jpg'],
    category: 'Casual Wear',
    in_stock: true
  },
  {
    id: 'c2178195-8669-42b7-a36c-2f9b2d8e4002',
    name: 'Golden Bloom Coordinate Pair',
    price: 1299,
    description: 'Brighten up your outings with the Golden Bloom coordinates set. Includes a gorgeous mustard-yellow printed tunic top with flared bell sleeves for her, matching a solid premium cotton resort shirt for him. Crafted from fine modal rayon.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/media__1781958689853.jpg'],
    category: 'Casual Wear',
    in_stock: true
  },
  {
    id: 'c3178195-8669-42b7-a36c-2f9b2d8e4003',
    name: 'Sunshine Meadow Twinning Set',
    price: 1350,
    description: 'Capture romantic photoshoot memories in these Sunshine coordinates. Features a lovely yellow floral print puff-sleeve top for her, paired with a matching yellow solid shirt with coordinated collar accents for him. Extremely light and photogenic.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/products/media__1781958689876.jpg'],
    category: 'Photoshoot Specials',
    in_stock: true
  },
  {
    id: 'c4178195-8669-42b7-a36c-2f9b2d8e4004',
    name: 'Summer Marigold Matching Set',
    price: 1250,
    description: 'A beautiful coordination of bright marigold yellow. Features a floral printed tunic top with bell sleeves for her, paired with a solid cotton shirt for him. Ideal for casual dates and summer outings.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/media__1781958689919.jpg'],
    category: 'Casual Wear',
    in_stock: true
  },
  {
    id: 'c5178195-8669-42b7-a36c-2f9b2d8e4005',
    name: 'Honey Floral Matching Pair',
    price: 1199,
    description: 'Twin in sweetness with this Honey Floral printed matching set. Soft printed top with puff sleeves for her, paired with a solid honey-yellow cotton shirt for him. Comfort meets style.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/products/media__1781958689961.jpg'],
    category: 'Casual Wear',
    in_stock: true
  }
];

async function seedProducts() {
  console.log("Seeding 5 custom couple outfits into Supabase...");
  try {
    const { data, error } = await supabase
      .from('products')
      .upsert(customProducts);

    if (error) {
      throw error;
    }
    console.log("Successfully seeded all 5 products into Supabase!");
  } catch (err) {
    console.error("SQL Upsert failed:", err.message || err);
  }
}

seedProducts();
