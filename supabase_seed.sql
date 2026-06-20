-- Seed sample matching outfits into products table
insert into public.products (id, name, price, description, sizes, images, category, in_stock)
values
  (
    '1a1d74d5-8669-42b7-a36c-2f9b2d8e4001',
    'Eternal Romance Ethnic Matching Set',
    1499,
    'Celebrate traditional festivities in sync. Includes a beautifully embroidered pink Georgette Anarkali Kurta for her, paired with a matching embroidered cotton-silk Kurta & Pyjama set for him. Exquisitely crafted with premium silver zari work.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array[
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600'
    ],
    'Ethnic Wear',
    true
  ),
  (
    '2b2d74d5-8669-42b7-a36c-2f9b2d8e4002',
    'Blushing Rose Linen Coordinates',
    1299,
    'Perfect for brunches and casual strolls. Features a lightweight, breathable rose-tinted linen wrap dress with side slit for her, and matching premium slim-fit linen button-down shirt for him. Feel light and connected.',
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=600'
    ],
    'Casual Wear',
    true
  ),
  (
    '3c3c74d5-8669-42b7-a36c-2f9b2d8e4003',
    'Sunshine Meadow Sundress & Shirt',
    1350,
    'Capture beautiful photoshoot memories. A vibrant yellow floral puff-sleeve midi dress for her, paired with a matching yellow floral print Cuban-collar resort shirt for him. Soft cotton fabric that breathes with ease.',
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600'
    ],
    'Photoshoot Specials',
    true
  ),
  (
    '4d4d74d5-8669-42b7-a36c-2f9b2d8e4004',
    'Midnight Love Matching Hoodies',
    1099,
    'Cozy matching couple hoodies in premium brushed fleece. Featuring subtle minimalist heart embroidery on the sleeves that connects when you hold hands. Relaxed fit for max comfort.',
    array['M', 'L', 'XL', 'XXL'],
    array[
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1556821810-ac404aa91e85?auto=format&fit=crop&q=80&w=600'
    ],
    'Casual Wear',
    true
  ),
  (
    '5e5e74d5-8669-42b7-a36c-2f9b2d8e4005',
    'Elegant Charm Satin Evening Wear',
    1450,
    'Stand out at dinners and cocktail nights. Includes a sleek midnight-navy satin cowl-neck slip dress for her, and matching premium satin formal shirt with coordinated collar accenting for him.',
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600'
    ],
    'Photoshoot Specials',
    true
  ),
  (
    '6f6f74d5-8669-42b7-a36c-2f9b2d8e4006',
    'Cozy Caramel Knit Sweaters',
    1199,
    'Stay warm and in style. Handcrafted matching beige ribbed cable-knit sweaters. Ultra-soft yarn that keeps you cozy on winter dates.',
    array['S', 'M', 'L', 'XL'],
    array[
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
    ],
    'Casual Wear',
    false
  ),
  
  -- NEW CUSTOM UPLOADED PRODUCTS SEEDS
  (
    'c1178195-8669-42b7-a36c-2f9b2d8e4001',
    'Grape Fusion Coordinating Set',
    1199,
    'Look stunning together in our Grape Fusion Coordinates. Features a beautiful purple cotton tunic top with elegant white printed patterns for her, paired with a matching rich purple solid cotton button-down shirt for him. Soft, breathable, and designed for anniversaries and dates.',
    array['S', 'M', 'L', 'XL'],
    array['/products/media__1781958689814.jpg'],
    'Casual Wear',
    true
  ),
  (
    'c2178195-8669-42b7-a36c-2f9b2d8e4002',
    'Golden Bloom Coordinate Pair',
    1299,
    'Brighten up your outings with the Golden Bloom coordinates set. Includes a gorgeous mustard-yellow printed tunic top with flared bell sleeves for her, matching a solid premium cotton resort shirt for him. Crafted from fine modal rayon.',
    array['S', 'M', 'L', 'XL'],
    array['/products/media__1781958689853.jpg'],
    'Casual Wear',
    true
  ),
  (
    'c3178195-8669-42b7-a36c-2f9b2d8e4003',
    'Sunshine Meadow Twinning Set',
    1350,
    'Capture romantic photoshoot memories in these Sunshine coordinates. Features a lovely yellow floral print puff-sleeve top for her, paired with a matching yellow solid shirt with coordinated collar accents for him. Extremely light and photogenic.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['/products/media__1781958689876.jpg'],
    'Photoshoot Specials',
    true
  ),
  (
    'c4178195-8669-42b7-a36c-2f9b2d8e4004',
    'Summer Marigold Matching Set',
    1250,
    'A beautiful coordination of bright marigold yellow. Features a floral printed tunic top with bell sleeves for her, paired with a solid cotton shirt for him. Ideal for casual dates and summer outings.',
    array['S', 'M', 'L', 'XL'],
    array['/products/media__1781958689919.jpg'],
    'Casual Wear',
    true
  ),
  (
    'c5178195-8669-42b7-a36c-2f9b2d8e4005',
    'Honey Floral Matching Pair',
    1199,
    'Twin in sweetness with this Honey Floral printed matching set. Soft printed top with puff sleeves for her, paired with a solid honey-yellow cotton shirt for him. Comfort meets style.',
    array['S', 'M', 'L', 'XL'],
    array['/products/media__1781958689961.jpg'],
    'Casual Wear',
    true
  )
on conflict (id) do update set
  name = excluded.name,
  price = excluded.price,
  description = excluded.description,
  sizes = excluded.sizes,
  images = excluded.images,
  category = excluded.category,
  in_stock = excluded.in_stock;
