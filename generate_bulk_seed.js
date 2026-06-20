const fs = require('fs');
const path = require('path');

// Predefined high-quality couple matching outfits profiles
const OUTFIT_PROFILES = [
  {
    name: 'Sapphire Silk Traditional Pair',
    category: 'Ethnic Wear',
    price: 1499,
    description: 'Rich royal blue silk kurta pyjama set for him and a matching embroidered Anarkali suit with heavy border dupatta for her. Perfect for weddings and grand festivals.'
  },
  {
    name: 'Emerald Leaf Rayon Co-ord Set',
    category: 'Casual Wear',
    price: 1199,
    description: 'Cool sage green matching set in breathable rayon. Features a classic cuban collar shirt for him and a coordinated button-down tunic top with smart cuffs for her.'
  },
  {
    name: 'Pastel Peach Blossom Midi & Shirt',
    category: 'Photoshoot Specials',
    price: 1350,
    description: 'Soft peach floral print sundress with smocked back for her, paired with a matching peach floral print cotton resort shirt for him. Designed for pre-wedding photoshoots.'
  },
  {
    name: 'Crimson Love Velvet Winter Set',
    category: 'Casual Wear',
    price: 1299,
    description: 'Deep crimson red matching couple sweatshirts in premium velvet finish. Features soft elasticated cuffs and minimalist hand-embroidered heart motifs on the chest.'
  },
  {
    name: 'Lavender Fields Linen Coordinates',
    category: 'Casual Wear',
    price: 1250,
    description: 'Relaxed lavender linen button-down shirt for him, paired with a matching lavender linen wrap dress for her. Lightweight, elegant, and perfect for summer lunches.'
  },
  {
    name: 'Turquoise Wave Rayon Coordinates',
    category: 'Casual Wear',
    price: 1150,
    description: 'Bright turquoise blue with white wave patterns. Matching tunic top with short bell sleeves for her, solid resort shirt with matching pattern collars for him.'
  },
  {
    name: 'Sunset Marigold Banarasi Set',
    category: 'Ethnic Wear',
    price: 1450,
    description: 'Marigold yellow matching ethnic wear. Raw silk kurta for him with zari work, and a gorgeous Banarasi silk lehenga choli set for her. Shine together on special events.'
  },
  {
    name: 'Sage Garden Cotton Coordinate Set',
    category: 'Casual Wear',
    price: 1200,
    description: 'A soothing sage green set. Features a floral printed puff-sleeve top for her, paired with a solid cotton shirt for him with coordinated cuff highlights.'
  },
  {
    name: 'Ivory Elegance Chikankari Set',
    category: 'Ethnic Wear',
    price: 1399,
    description: 'Classic off-white Chikankari embroidered kurta for him and matching Georgette Chikankari kurti with palazzos for her. Timeless hand-crafted beauty.'
  },
  {
    name: 'Cherry Blossom Resort Pair',
    category: 'Photoshoot Specials',
    price: 1320,
    description: 'Vibrant cherry blossom pink matching set. Tiered maxi dress with tie-up straps for her, matching pink resort shirt with matching pocket detail for him.'
  },
  {
    name: 'Indigo Breeze Handblock Printed Set',
    category: 'Casual Wear',
    price: 1290,
    description: 'True indigo blue handblock printed set. Straight-cut cotton top for her, matching handblock printed slim shirt for him. Organic dyes and premium cotton.'
  },
  {
    name: 'Mint Glow Linen Twinning Set',
    category: 'Casual Wear',
    price: 1220,
    description: 'Light mint green coordinates. Breezy linen shirt for him, paired with a matching mint linen tiered dress for her. Keep it fresh and comfortable.'
  },
  {
    name: 'Midnight Rose Satin Evening Wear',
    category: 'Photoshoot Specials',
    price: 1490,
    description: 'Deep black satin evening wear. Sleek cowl-neck midi dress for her, paired with a premium satin shirt for him with black rose embroidery on the collar.'
  },
  {
    name: 'Lemon Sorbet Cotton Coordinates',
    category: 'Casual Wear',
    price: 1099,
    description: 'Bright lemon yellow matching set in premium mulmul cotton. Includes a matching short top for her and casual short-sleeve shirt for him.'
  },
  {
    name: 'Olive Grove Linen Safari Set',
    category: 'Casual Wear',
    price: 1280,
    description: 'Earthy olive green matching casuals. Linen shirt with double front pockets for him, matching linen paperbag waist shorts and top set for her.'
  },
  {
    name: 'Royal Ruby Georgette Set',
    category: 'Ethnic Wear',
    price: 1450,
    description: 'Deep ruby red georgette couple set. Elegant kurta-pyjama for him, paired with a matching embroidered salwar suit with mirror work for her.'
  },
  {
    name: 'Ocean Breeze Casual Set',
    category: 'Casual Wear',
    price: 1199,
    description: 'Sky blue and white striped matching set. Casual shirt for him and a matching button-down shirt dress with belt for her.'
  },
  {
    name: 'Terracotta Earth Rayon Set',
    category: 'Casual Wear',
    price: 1240,
    description: 'Earthy terracotta brown couple matching outfit. Solid relaxed fit shirt for him, matching balloon sleeve crop top and skirt set for her.'
  },
  {
    name: 'Lilac Dream Organza Pair',
    category: 'Photoshoot Specials',
    price: 1420,
    description: 'Lilac floral printed couple set. Beautiful organza dupatta and matching suit for her, coordinating lilac cotton silk shirt for him.'
  },
  {
    name: 'Mustard Harmony Kurti & Shirt',
    category: 'Casual Wear',
    price: 1150,
    description: 'Mustard yellow floral print outfit. Flared tunic top with delicate lace detailing for her, matching yellow printed shirt for him.'
  },
  {
    name: 'Rose Quartz Cotton Set',
    category: 'Casual Wear',
    price: 1180,
    description: 'Soft rose quartz pink coordinates. Breathable cotton shirt for him, matching tiered summer dress with ruffle detailing for her.'
  },
  {
    name: 'Forest Fern Floral Co-ord',
    category: 'Casual Wear',
    price: 1260,
    description: 'Deep forest green matching outfit with white fern prints. Casual resort shirt for him, matching wrap skirt and top for her.'
  },
  {
    name: 'Desert Sand Linen Coordinates',
    category: 'Casual Wear',
    price: 1230,
    description: 'Neutral beige sand linen couple set. Casual short-sleeve shirt for him, matching front-tie crop top and high-waist trousers for her.'
  },
  {
    name: 'Vintage Wine Velvet Pair',
    category: 'Photoshoot Specials',
    price: 1380,
    description: 'Rich wine-colored velvet matching sweatshirts. Super soft, luxurious feel with elegant minimalist couple branding.'
  },
  {
    name: 'Aqua Marine Cotton Coordinates',
    category: 'Casual Wear',
    price: 1120,
    description: 'Aqua blue printed couple wear. Casual collared shirt for him, matching print cold-shoulder top for her.'
  },
  {
    name: 'Golden Hour Silk Coordinates',
    category: 'Photoshoot Specials',
    price: 1480,
    description: 'Lustrous gold silk shirt for him, matching gold satin slip dress for her. Exudes premium feel, perfect for golden hour photoshoots.'
  },
  {
    name: 'Mocha Latte Knitted Sweaters',
    category: 'Casual Wear',
    price: 1250,
    description: 'Matching mocha brown knitted winter wear. Cozy relaxed fit sweaters with classic crew neck for both men and women.'
  },
  {
    name: 'Charcoal Love Coordinating Hoodies',
    category: 'Casual Wear',
    price: 1199,
    description: 'Minimalist charcoal grey couple hoodies. Features matching small pocket embroidery details that align when standing together.'
  },
  {
    name: 'Teal Blossom Rayon Set',
    category: 'Casual Wear',
    price: 1210,
    description: 'Vibrant teal blue coordinates with white floral motifs. Modal rayon shirt for him, matching asymmetric tunic for her.'
  },
  {
    name: 'Peach Paradise Cotton Set',
    category: 'Casual Wear',
    price: 1170,
    description: 'Bright peach cotton couple matching. Comfort-fit shirt for him, matching printed tunic top for her with handworked button details.'
  },
  {
    name: 'Orchid Mist Ethnic Set',
    category: 'Ethnic Wear',
    price: 1400,
    description: 'Pastel orchid purple cotton-silk ethnic wear. Straight kurta for him, matching embroidered anarkali kurta and pants for her.'
  },
  {
    name: 'Sunflower Rayon Beachwear',
    category: 'Photoshoot Specials',
    price: 1300,
    description: 'Bright yellow sunflower printed beach shirt for him, matching sunflower sundress with front slit for her. Made for beach vacations.'
  },
  {
    name: 'Midnight Navy Classic Shirt & Dress',
    category: 'Casual Wear',
    price: 1280,
    description: 'Elegant dark navy blue coordinates. Solid casual shirt for him, matching navy midi dress with pocket details for her.'
  },
  {
    name: 'Coral Reef Cotton Coordinates',
    category: 'Casual Wear',
    price: 1160,
    description: 'Energetic coral pink matching set. Casual shirt for him, matching coral print top with flared sleeves for her.'
  },
  {
    name: 'Pistachio Green Linen Set',
    category: 'Casual Wear',
    price: 1250,
    description: 'Light pistachio green linen couple set. Breezy linen shirt for him, matching linen wrap-style midi dress for her.'
  }
];

// Directories
const productsDir = path.join(__dirname, 'public', 'products');
const outputSqlFile = path.join(__dirname, 'supabase_bulk_products.sql');

function generateUUID(index) {
  // Generates a predictable, valid UUID based on the index to allow updates/idempotency
  const paddedIndex = String(index).padStart(4, '0');
  return `d1178195-8669-42b7-a36c-2f9b2d8e${paddedIndex}`;
}

async function run() {
  console.log('Scanning public/products directory for images...');
  
  if (!fs.existsSync(productsDir)) {
    console.error(`Error: Products directory not found at ${productsDir}`);
    process.exit(1);
  }

  // Read all files
  const files = fs.readdirSync(productsDir);
  
  // Filter for image formats
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const imageFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return imageExtensions.includes(ext) && !file.startsWith('.');
  });

  if (imageFiles.length === 0) {
    console.log('\n⚠️ No images found in public/products folder.');
    console.log('Please copy your 30-35 product images into c:\\Users\\user\\Documents\\couple\\public\\products and run this script again.\n');
    return;
  }

  console.log(`Found ${imageFiles.length} image(s) in public/products.`);

  // Generate SQL
  let sqlContent = `-- Auto-generated SQL Seed for matching couple dresses\n`;
  sqlContent += `-- Generated on ${new Date().toISOString()}\n\n`;
  sqlContent += `INSERT INTO public.products (id, name, price, description, sizes, images, category, in_stock)\nVALUES\n`;

  const values = [];

  imageFiles.forEach((file, index) => {
    // Select a profile cyclically
    const profile = OUTFIT_PROFILES[index % OUTFIT_PROFILES.length];
    
    // Generate UUID
    const id = generateUUID(index + 1);
    
    // Escape single quotes for SQL
    const escapedName = profile.name.replace(/'/g, "''");
    const escapedDesc = profile.description.replace(/'/g, "''");
    const escapedCategory = profile.category.replace(/'/g, "''");
    const imageUrl = `/products/${file}`;

    // Format SQL values row
    const valueRow = `  (
    '${id}',
    '${escapedName}',
    ${profile.price},
    '${escapedDesc}',
    ARRAY['S', 'M', 'L', 'XL', 'XXL'],
    ARRAY['${imageUrl}'],
    '${escapedCategory}',
    true
  )`;
    values.push(valueRow);
  });

  sqlContent += values.join(',\n') + '\n';
  sqlContent += `ON CONFLICT (id) DO UPDATE SET\n`;
  sqlContent += `  name = excluded.name,\n`;
  sqlContent += `  price = excluded.price,\n`;
  sqlContent += `  description = excluded.description,\n`;
  sqlContent += `  sizes = excluded.sizes,\n`;
  sqlContent += `  images = excluded.images,\n`;
  sqlContent += `  category = excluded.category,\n`;
  sqlContent += `  in_stock = excluded.in_stock;\n`;

  // Write file
  fs.writeFileSync(outputSqlFile, sqlContent, 'utf8');

  console.log(`\n🎉 Success! Generated SQL file at ${outputSqlFile}`);
  console.log(`Total Products formatted: ${imageFiles.length}`);
  console.log(`How to apply:`);
  console.log(`1. Open your Supabase Dashboard -> SQL Editor.`);
  console.log(`2. Copy all code from 'supabase_bulk_products.sql'.`);
  console.log(`3. Paste it in the SQL Editor and click 'Run'.`);
  console.log(`This will instantly import/update all ${imageFiles.length} products with gorgeous names, descriptions, sizing, and prices between ₹1,000 and ₹1,500!\n`);
}

run();
