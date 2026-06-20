# 🌸 TwoHearts: Matching Couple Outfits E-Commerce Store

TwoHearts is a modern, mobile-first e-commerce web application dedicated to selling matching "his & her" couple dresses and coordinating sets. Featuring a romantic pastel-rose design, manual UPI payment flows, and a complete admin management dashboard.

## 🚀 Tech Stack
- **Frontend Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (soft rose-pastel color palette, responsive, mobile-first design)
- **Database & Auth**: Supabase (PostgreSQL, Supabase Authentication, Supabase Storage for photos & receipts)
- **Icons**: Lucide React

---

## 📂 Project Structure
```
src/
├── app/
│   ├── layout.tsx                # Wraps site in Navbar, Footer, and CartProvider
│   ├── page.tsx                  # Home Page (Hero, quick categories, featured outfits)
│   ├── products/
│   │   ├── page.tsx              # Catalog Grid (filters by Ethnic, Casual, Photoshoot)
│   │   └── [id]/
│   │       └── page.tsx          # Product Details (image gallery, sizes, cart addition)
│   ├── cart/
│   │   └── page.tsx              # Cart Summary & checkout with device-specific UPI pay
│   └── admin/
│       ├── layout.tsx            # Admin side navigation & Supabase auth guard
│       ├── page.tsx              # Admin Products Panel (lists, search, delete)
│       ├── login/
│       │   └── page.tsx          # Admin Sign In (email/password via Supabase)
│       ├── products/
│       │   ├── new/
│       │   │   └── page.tsx      # Add matching dress sets with image storage uploads
│       │   └── [id]/
│       │       └── page.tsx      # Edit existing dress sets
│       ├── orders/
│       │   └── page.tsx          # Orders Audit (verifies transaction IDs & receipts)
│       └── settings/
│           └── page.tsx          # Payment Configuration (UPI ID & QR Code upload)
├── components/
│   ├── Navbar.tsx                # Responsive header with cart item badge
│   ├── Footer.tsx                # Romantic themed footer
│   ├── ProductCard.tsx           # Product display card with hover effects
│   └── CartContext.tsx           # Shared client cart hook & localStorage syncing
├── lib/
│   ├── supabase.ts               # Supabase JS client initializations
│   └── mockData.ts               # Sandbox fallbacks for database offline mode
└── types/
    └── index.ts                  # Shared TypeScript interfaces
```

---

## 🛠️ Step-by-Step Setup Instructions

### 1. Clone & Install Dependencies
Ensure you have Node.js installed, then run:
```bash
npm install
```

### 2. Configure Supabase Database Schema
1. Go to the [Supabase Dashboard](https://supabase.com/) and create a new project.
2. Open the **SQL Editor** from the left-side menu.
3. Click **New Query**, copy the contents of [supabase_schema.sql](file:///supabase_schema.sql), and click **Run**. This will create the `products`, `orders`, and `settings` tables, insert default configurations, and set up Row Level Security (RLS) policies.
4. (Optional) Open another query, copy [supabase_seed.sql](file:///supabase_seed.sql), and click **Run** to prepopulate your store catalog immediately.

### 3. Create Supabase Storage Bucket
1. In the Supabase Dashboard, navigate to **Storage**.
2. Click **New Bucket**, name it exactly `couple-dresses`, and make it **Public**.
3. Under the bucket policies, add a policy to **Allow public read access** and **Allow authenticated users to insert/upload files** (necessary for admin image uploads).

### 4. Create an Admin Account
1. In the Supabase Dashboard, navigate to **Authentication**.
2. Click **Users** -> **Add User** -> **Create User**.
3. Enter the email and password you want to use for the Admin Control Center, and toggle off "Send email confirmation" to activate it immediately.

### 5. Setup Environment Variables
Create a `.env.local` file in the root folder (using [.env.example](file:///.env.example) as reference):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

### 6. Run the Application locally
Start the local Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the storefront, or [http://localhost:3000/admin](http://localhost:3000/admin) to log into the Admin Control Center.


---

## 📦 Seeding & Bulk Uploading 30-35 Products

You can populate your store with 30-35 matching couple sets in two ways:

### Method A: Seed 35 Beautiful Demo Products (Instantly)
To see how a fully loaded catalog of 35 items looks with high-quality fashion images, categories, and dual-sizing:
1. Open the file `supabase_demo_35.sql` generated in the root.
2. Copy its contents.
3. Open your **Supabase Dashboard -> SQL Editor**, paste the SQL, and click **Run**.
4. The storefront will immediately show 35 matching sets priced between ₹1,000 and ₹1,500.

### Method B: Uploading Your Own 30-35 Images (Auto-Naming & Mapping)
If you have your own photos and want to bulk-register them into the database with attractive coordinate set names, matching descriptions, sizing (S/M/L/XL/XXL), and pricing (₹1,000 - ₹1,500):
1. Copy all your product image files (e.g., `image1.jpg`, `image2.jpg`, etc.) into your local folder:
   `public/products/`
2. Open your terminal in the project root and run:
   ```bash
   node generate_bulk_seed.js
   ```
3. This scans the folder, auto-generates premium names and details for each image, and writes them into a new SQL seed file: `supabase_bulk_products.sql` in your root.
4. Copy the SQL code from `supabase_bulk_products.sql`.
5. Go to your **Supabase Dashboard -> SQL Editor**, paste the SQL, and click **Run**.
6. This will instantly import all your products with your custom local images!

---

## 💳 Manual UPI Payment Flow

The payment checkout is designed with a frictionless device-detecting manual UPI flow:
1. **Desktop Users**: See the admin-uploaded scan QR code on their screen. They scan with PhonePe/GPay/Paytm.
2. **Mobile Users**: See a **"Pay with UPI App"** button. Tapping it opens their active mobile UPI apps directly via deep link (`upi://pay?pa=UPI_ID&pn=SHOP_NAME&am=AMOUNT&cu=INR&tn=ORDER_ID`) with amount, shop name, and order ID prefilled.
3. **Audit Verification**: After transferring, the customer inputs their 12-digit UPI transaction reference ID or uploads a payment receipt screenshot.
4. **Order Status**: Placed orders start as `Pending`. The admin verifies the transaction ID/screenshot in the dashboard and transitions the status to `Paid` &rarr; `Shipped` &rarr; `Delivered`.

---

## 🚀 Git Push & Vercel Deployment

### GitHub Version Control
Initialize git repository and push to GitHub:
```bash
git init
git add .
git commit -m "feat: initial couple dresses e-commerce platform release"
# Create a repository on github.com and run:
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```

### Vercel Deployment
1. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New** &rarr; **Project**.
2. Import your GitHub repository.
3. Under **Environment Variables**, paste:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. Vercel will build and launch your site.

### Mapping a Custom Domain on Vercel
1. In Vercel, navigate to your project **Settings** &rarr; **Domains**.
2. Enter your custom domain name (e.g. `www.twoheartsoutfits.com`) and click **Add**.
3. Vercel will output DNS records (A record or CNAME).
4. Go to your domain registrar (GoDaddy, Namecheap, Google Domains) and create the corresponding A Record pointing to Vercel's IP (`76.76.21.21`) or CNAME pointing to `cname.vercel-dns.com`.
5. Once DNS propagates, Vercel will automatically provision SSL certificates.
