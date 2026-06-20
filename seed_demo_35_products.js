const fs = require('fs');
const path = require('path');

const DEMO_PROFILES = [
  {
    name: 'Sapphire Silk Traditional Pair',
    category: 'Ethnic Wear',
    price: 1499,
    description: 'Rich royal blue silk kurta pyjama set for him and a matching embroidered Anarkali suit with heavy border dupatta for her. Perfect for weddings and grand festivals.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Emerald Leaf Rayon Co-ord Set',
    category: 'Casual Wear',
    price: 1199,
    description: 'Cool sage green matching set in breathable rayon. Features a classic cuban collar shirt for him and a coordinated button-down tunic top with smart cuffs for her.',
    image: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Pastel Peach Blossom Midi & Shirt',
    category: 'Photoshoot Specials',
    price: 1350,
    description: 'Soft peach floral print sundress with smocked back for her, paired with a matching peach floral print cotton resort shirt for him. Designed for pre-wedding photoshoots.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Crimson Love Velvet Winter Set',
    category: 'Casual Wear',
    price: 1299,
    description: 'Deep crimson red matching couple sweatshirts in premium velvet finish. Features soft elasticated cuffs and minimalist hand-embroidered heart motifs on the chest.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Lavender Fields Linen Coordinates',
    category: 'Casual Wear',
    price: 1250,
    description: 'Relaxed lavender linen button-down shirt for him, paired with a matching lavender linen wrap dress for her. Lightweight, elegant, and perfect for summer lunches.',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Turquoise Wave Rayon Coordinates',
    category: 'Casual Wear',
    price: 1150,
    description: 'Bright turquoise blue with white wave patterns. Matching tunic top with short bell sleeves for her, solid resort shirt with matching pattern collars for him.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Sunset Marigold Banarasi Set',
    category: 'Ethnic Wear',
    price: 1450,
    description: 'Marigold yellow matching ethnic wear. Raw silk kurta for him with zari work, and a gorgeous Banarasi silk lehenga choli set for her. Shine together on special events.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Sage Garden Cotton Coordinate Set',
    category: 'Casual Wear',
    price: 1200,
    description: 'A soothing sage green set. Features a floral printed puff-sleeve top for her, paired with a solid cotton shirt for him with coordinated cuff highlights.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Ivory Elegance Chikankari Set',
    category: 'Ethnic Wear',
    price: 1399,
    description: 'Classic off-white Chikankari embroidered kurta for him and matching Georgette Chikankari kurti with palazzos for her. Timeless hand-crafted beauty.',
    image: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Cherry Blossom Resort Pair',
    category: 'Photoshoot Specials',
    price: 1320,
    description: 'Vibrant cherry blossom pink matching set. Tiered maxi dress with tie-up straps for her, matching pink resort shirt with matching pocket detail for him.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Indigo Breeze Handblock Printed Set',
    category: 'Casual Wear',
    price: 1290,
    description: 'True indigo blue handblock printed set. Straight-cut cotton top for her, matching handblock printed slim shirt for him. Organic dyes and premium cotton.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Mint Glow Linen Twinning Set',
    category: 'Casual Wear',
    price: 1220,
    description: 'Light mint green coordinates. Breezy linen shirt for him, paired with a matching mint linen tiered dress for her. Keep it fresh and comfortable.',
    image: 'https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Midnight Rose Satin Evening Wear',
    category: 'Photoshoot Specials',
    price: 1490,
    description: 'Deep black satin evening wear. Sleek cowl-neck midi dress for her, paired with a premium satin shirt for him with black rose embroidery on the collar.',
    image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Lemon Sorbet Cotton Coordinates',
    category: 'Casual Wear',
    price: 1099,
    description: 'Bright lemon yellow matching set in premium mulmul cotton. Includes a matching short top for her and casual short-sleeve shirt for him.',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Olive Grove Linen Safari Set',
    category: 'Casual Wear',
    price: 1280,
    description: 'Earthy olive green matching casuals. Linen shirt with double front pockets for him, matching linen paperbag waist shorts and top set for her.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Royal Ruby Georgette Set',
    category: 'Ethnic Wear',
    price: 1450,
    description: 'Deep ruby red georgette couple set. Elegant kurta-pyjama for him, paired with a matching embroidered salwar suit with mirror work for her.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Ocean Breeze Casual Set',
    category: 'Casual Wear',
    price: 1199,
    description: 'Sky blue and white striped matching set. Casual shirt for him and a matching button-down shirt dress with belt for her.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Terracotta Earth Rayon Set',
    category: 'Casual Wear',
    price: 1240,
    description: 'Earthy terracotta brown couple matching outfit. Solid relaxed fit shirt for him, matching balloon sleeve crop top and skirt set for her.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Lilac Dream Organza Pair',
    category: 'Photoshoot Specials',
    price: 1420,
    description: 'Lilac floral printed couple set. Beautiful organza dupatta and matching suit for her, coordinating lilac cotton silk shirt for him.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Mustard Harmony Kurti & Shirt',
    category: 'Casual Wear',
    price: 1150,
    description: 'Mustard yellow floral print outfit. Flared tunic top with delicate lace detailing for her, matching yellow printed shirt for him.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Rose Quartz Cotton Set',
    category: 'Casual Wear',
    price: 1180,
    description: 'Soft rose quartz pink coordinates. Breathable cotton shirt for him, matching tiered summer dress with ruffle detailing for her.',
    image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Forest Fern Floral Co-ord',
    category: 'Casual Wear',
    price: 1260,
    description: 'Deep forest green matching outfit with white fern prints. Casual resort shirt for him, matching wrap skirt and top for her.',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Desert Sand Linen Coordinates',
    category: 'Casual Wear',
    price: 1230,
    description: 'Neutral beige sand linen couple set. Casual short-sleeve shirt for him, matching front-tie crop top and high-waist trousers for her.',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Vintage Wine Velvet Pair',
    category: 'Photoshoot Specials',
    price: 1380,
    description: 'Rich wine-colored velvet matching sweatshirts. Super soft, luxurious feel with elegant minimalist couple branding.',
    image: 'https://images.unsplash.com/photo-1502323747285-f59ad13b090f?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Aqua Marine Cotton Coordinates',
    category: 'Casual Wear',
    price: 1120,
    description: 'Aqua blue printed couple wear. Casual collared shirt for him, matching print cold-shoulder top for her.',
    image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Golden Hour Silk Coordinates',
    category: 'Photoshoot Specials',
    price: 1480,
    description: 'Lustrous gold silk shirt for him, matching gold satin slip dress for her. Exudes premium feel, perfect for golden hour photoshoots.',
    image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Mocha Latte Knitted Sweaters',
    category: 'Casual Wear',
    price: 1250,
    description: 'Matching mocha brown knitted winter wear. Cozy relaxed fit sweaters with classic crew neck for both men and women.',
    image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Charcoal Love Coordinating Hoodies',
    category: 'Casual Wear',
    price: 1199,
    description: 'Minimalist charcoal grey couple hoodies. Features matching small pocket embroidery details that align when standing together.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Teal Blossom Rayon Set',
    category: 'Casual Wear',
    price: 1210,
    description: 'Vibrant teal blue coordinates with white floral motifs. Modal rayon shirt for him, matching asymmetric tunic for her.',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Peach Paradise Cotton Set',
    category: 'Casual Wear',
    price: 1170,
    description: 'Bright peach cotton couple matching. Comfort-fit shirt for him, matching printed tunic top for her with handworked button details.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Orchid Mist Ethnic Set',
    category: 'Ethnic Wear',
    price: 1400,
    description: 'Pastel orchid purple cotton-silk ethnic wear. Straight kurta for him, matching embroidered anarkali kurta and pants for her.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Sunflower Rayon Beachwear',
    category: 'Photoshoot Specials',
    price: 1300,
    description: 'Bright yellow sunflower printed beach shirt for him, matching sunflower sundress with front slit for her. Made for beach vacations.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Midnight Navy Classic Shirt & Dress',
    category: 'Casual Wear',
    price: 1280,
    description: 'Elegant dark navy blue coordinates. Solid casual shirt for him, matching navy midi dress with pocket details for her.',
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Coral Reef Cotton Coordinates',
    category: 'Casual Wear',
    price: 1160,
    description: 'Energetic coral pink matching set. Casual shirt for him, matching coral print top with flared sleeves for her.',
    image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Pistachio Green Linen Set',
    category: 'Casual Wear',
    price: 1250,
    description: 'Light pistachio green linen couple set. Breezy linen shirt for him, matching linen wrap-style midi dress for her.',
    image: 'https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?auto=format&fit=crop&q=80&w=600'
  }
];

const outputSqlFile = path.join(__dirname, 'supabase_demo_35.sql');

function generateUUID(index) {
  const paddedIndex = String(index).padStart(4, '0');
  return `e1178195-8669-42b7-a36c-2f9b2d8e${paddedIndex}`;
}

async function run() {
  console.log('Generating 35 high-quality demo couple products SQL...');

  let sqlContent = `-- 35 High-Quality couple dresses products seed\n`;
  sqlContent += `-- Generated on ${new Date().toISOString()}\n\n`;
  sqlContent += `INSERT INTO public.products (id, name, price, description, sizes, images, category, in_stock)\nVALUES\n`;

  const values = [];

  DEMO_PROFILES.forEach((profile, index) => {
    const id = generateUUID(index + 1);
    const escapedName = profile.name.replace(/'/g, "''");
    const escapedDesc = profile.description.replace(/'/g, "''");
    const escapedCategory = profile.category.replace(/'/g, "''");

    const valueRow = `  (
    '${id}',
    '${escapedName}',
    ${profile.price},
    '${escapedDesc}',
    ARRAY['S', 'M', 'L', 'XL', 'XXL'],
    ARRAY['${profile.image}'],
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

  fs.writeFileSync(outputSqlFile, sqlContent, 'utf8');

  console.log(`\n🎉 Success! Generated demo SQL file at ${outputSqlFile}`);
  console.log(`Total Products formatted: ${DEMO_PROFILES.length}`);
  console.log(`Open and execute this file in your Supabase SQL Editor to seed the 35 demo matching outfits!`);
}

run();
