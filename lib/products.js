// ---------------------------------------------------------------------------
// Fashionly — static product catalogue
// Men, Women and Kids each have 24 products (72 total).
// Images use picsum.photos seeds so the demo renders without any assets.
// ---------------------------------------------------------------------------

// --- Keyword-matched imagery ----------------------------------------------
// We use loremflickr.com which returns a real photo matching the keyword(s),
// so a "Jeans" product shows jeans, a "Shirt" shows shirts, etc.
// The `lock` param pins a specific photo so each product/gallery image is stable.

// Map each catalogue category to descriptive search keywords.
const CATEGORY_KEYWORDS = {
  // men + shared
  Shirts: "shirt,menswear",
  "T-Shirts": "tshirt,fashion",
  Jeans: "jeans,denim",
  Blazers: "blazer,suit",
  Hoodies: "hoodie,streetwear",
  Trousers: "trousers,pants",
  Jackets: "jacket,outerwear",
  Shorts: "shorts,summer",
  Sweaters: "sweater,knitwear",
  Footwear: "shoes,fashion",
  // women
  Dresses: "dress,fashion",
  Tops: "blouse,top",
  Skirts: "skirt,fashion",
  Ethnic: "saree,indian,clothing",
  Activewear: "activewear,gym",
  "Co-ords": "outfit,fashion",
  // kids
  "Boys T-Shirts": "kids,tshirt",
  "Girls Dresses": "girl,dress",
  "Boys Jeans": "kids,jeans",
  Sweatshirts: "kids,sweatshirt",
  Sleepwear: "kids,pajamas",
  Dungarees: "kids,overalls",
  "Boys Shorts": "kids,shorts",
  "Girls Sets": "girl,clothing",
  Bottoms: "kids,pants",
  Innerwear: "kids,clothing",
  "Boys Shirts": "boy,shirt",
};

function keywordsFor(category, gender) {
  if (CATEGORY_KEYWORDS[category]) return CATEGORY_KEYWORDS[category];
  return gender === "kids" ? "kids,clothing" : "fashion,clothing";
}

// Small deterministic hash so each product gets its own (stable) set of photos.
function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Build 4 keyword-matched gallery images for a product.
function buildImages(id, keywords) {
  const base = (hashStr(id) % 80) + 1;
  return Array.from(
    { length: 4 },
    (_, i) => `https://loremflickr.com/500/640/${keywords}?lock=${base + i}`
  );
}

// Helper to keep entries terse: [id, name, brand, sub, price, mrp, rating, tag, colors, sizes]
const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZES_KIDS = ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"];
const SIZES_SHOES = ["6", "7", "8", "9", "10", "11"];

const make = (gender, defaultSizes) => (rows) =>
  rows.map((r) => {
    const category = r[3];
    const keywords = keywordsFor(category, gender);
    const images = buildImages(r[0], keywords);
    return {
      id: r[0],
      name: r[1],
      brand: r[2],
      gender,
      category,
      price: r[4],
      mrp: r[5],
      rating: r[6],
      tag: r[7] || null,
      colors: r[8] || ["#1a1a1a", "#c2185b", "#2563eb"],
      sizes: r[9] || defaultSizes,
      keywords,
      image: images[0],
      images,
    };
  });

const menMaker = make("men", SIZES_APPAREL);
const womenMaker = make("women", SIZES_APPAREL);
const kidsMaker = make("kids", SIZES_KIDS);

// ----------------------------------- MEN -----------------------------------
export const men = menMaker([
  ["men-01", "Classic Oxford Cotton Shirt", "Fashionly Core", "Shirts", 1299, 2499, 4.5, "TRENDING"],
  ["men-02", "Slim Fit Stretch Denim Jeans", "Denim Co.", "Jeans", 1899, 3299, 4.4, null],
  ["men-03", "Essential Crew Neck T-Shirt", "Fashionly Core", "T-Shirts", 599, 999, 4.6, "BESTSELLER"],
  ["men-04", "Tailored Wool Blend Blazer", "Marquee", "Blazers", 4499, 7999, 4.7, "PREMIUM"],
  ["men-05", "Hooded Pullover Sweatshirt", "Urban Trail", "Hoodies", 1599, 2799, 4.3, null],
  ["men-06", "Chino Slim Trousers", "Fashionly Core", "Trousers", 1499, 2599, 4.4, null],
  ["men-07", "Printed Resort Half-Sleeve Shirt", "Coastline", "Shirts", 1199, 1999, 4.2, "NEW"],
  ["men-08", "Bomber Zip Jacket", "Urban Trail", "Jackets", 2999, 4999, 4.5, "TRENDING"],
  ["men-09", "Polo Pique T-Shirt", "Greenway", "T-Shirts", 899, 1499, 4.4, null],
  ["men-10", "Linen Drawstring Shorts", "Coastline", "Shorts", 899, 1599, 4.1, "NEW"],
  ["men-11", "Heavy Knit Roll-Neck Sweater", "Marquee", "Sweaters", 2199, 3799, 4.6, null],
  ["men-12", "Performance Running Sneakers", "Stride", "Footwear", 2799, 4499, 4.5, "BESTSELLER", ["#1a1a1a", "#ffffff", "#dc2626"], SIZES_SHOES],
  ["men-13", "Leather Derby Formal Shoes", "Marquee", "Footwear", 3499, 5999, 4.6, "PREMIUM", ["#3b2417", "#1a1a1a"], SIZES_SHOES],
  ["men-14", "Quilted Puffer Jacket", "Urban Trail", "Jackets", 3799, 6499, 4.5, null],
  ["men-15", "Striped Cotton Crew Tee", "Greenway", "T-Shirts", 699, 1199, 4.3, null],
  ["men-16", "Cargo Utility Joggers", "Stride", "Trousers", 1699, 2899, 4.4, "TRENDING"],
  ["men-17", "Checked Flannel Overshirt", "Coastline", "Shirts", 1799, 2999, 4.4, null],
  ["men-18", "Graphic Oversized T-Shirt", "Fashionly Core", "T-Shirts", 749, 1299, 4.2, "NEW"],
  ["men-19", "Denim Trucker Jacket", "Denim Co.", "Jackets", 2599, 4299, 4.5, null],
  ["men-20", "Merino V-Neck Pullover", "Marquee", "Sweaters", 2499, 4199, 4.6, "PREMIUM"],
  ["men-21", "Tapered Smart Trousers", "Fashionly Core", "Trousers", 1599, 2799, 4.3, null],
  ["men-22", "Canvas Casual Slip-Ons", "Stride", "Footwear", 1499, 2499, 4.2, null, ["#1a1a1a", "#6b7280", "#ffffff"], SIZES_SHOES],
  ["men-23", "Athleisure Track Shorts", "Greenway", "Shorts", 799, 1399, 4.1, null],
  ["men-24", "Henley Long-Sleeve T-Shirt", "Urban Trail", "T-Shirts", 999, 1699, 4.4, "BESTSELLER"],
]);

// ---------------------------------- WOMEN ----------------------------------
export const women = womenMaker([
  ["women-01", "Floral Tiered Maxi Dress", "Fashionly Muse", "Dresses", 1999, 3499, 4.6, "TRENDING"],
  ["women-02", "High-Waist Mom Fit Jeans", "Denim Co.", "Jeans", 1799, 2999, 4.5, "BESTSELLER"],
  ["women-03", "Ribbed Crop Top", "Fashionly Muse", "Tops", 699, 1199, 4.4, null],
  ["women-04", "Pleated Midi Skirt", "Marquee", "Skirts", 1499, 2599, 4.5, "NEW"],
  ["women-05", "Oversized Boyfriend Blazer", "Marquee", "Blazers", 3499, 5999, 4.7, "PREMIUM"],
  ["women-06", "Knit Bodycon Dress", "Coastline", "Dresses", 1699, 2899, 4.4, null],
  ["women-07", "Puff-Sleeve Cotton Blouse", "Fashionly Muse", "Tops", 1099, 1899, 4.5, "TRENDING"],
  ["women-08", "Wide-Leg Palazzo Trousers", "Greenway", "Trousers", 1399, 2399, 4.3, null],
  ["women-09", "Quilted Longline Coat", "Urban Trail", "Jackets", 3999, 6999, 4.6, "PREMIUM"],
  ["women-10", "Anarkali Embroidered Kurta", "Saffron", "Ethnic", 2299, 3999, 4.7, "BESTSELLER"],
  ["women-11", "Strappy Block Heel Sandals", "Stride", "Footwear", 1899, 3199, 4.4, null, ["#d4a373", "#1a1a1a", "#c2185b"], SIZES_SHOES],
  ["women-12", "Athleisure Seamless Leggings", "Stride", "Activewear", 999, 1799, 4.5, "NEW"],
  ["women-13", "Satin Slip Cami Dress", "Fashionly Muse", "Dresses", 1799, 2999, 4.4, null],
  ["women-14", "Chunky Knit Cardigan", "Marquee", "Sweaters", 2199, 3699, 4.5, null],
  ["women-15", "Printed Co-ord Set", "Coastline", "Co-ords", 2499, 4199, 4.6, "TRENDING"],
  ["women-16", "Denim Pinafore Dress", "Denim Co.", "Dresses", 1899, 3199, 4.3, null],
  ["women-17", "Silk Blend Saree", "Saffron", "Ethnic", 3499, 5999, 4.7, "PREMIUM"],
  ["women-18", "Ballet Flat Loafers", "Stride", "Footwear", 1599, 2699, 4.3, null, ["#1a1a1a", "#f4a8c0", "#ffffff"], SIZES_SHOES],
  ["women-19", "Cropped Puffer Vest", "Urban Trail", "Jackets", 2299, 3899, 4.4, "NEW"],
  ["women-20", "High-Rise Flared Jeans", "Denim Co.", "Jeans", 1999, 3399, 4.5, null],
  ["women-21", "Embellished Party Top", "Fashionly Muse", "Tops", 1299, 2199, 4.4, "TRENDING"],
  ["women-22", "Linen Wrap Midi Dress", "Coastline", "Dresses", 2199, 3699, 4.5, null],
  ["women-23", "Sports Padded Bra Set", "Stride", "Activewear", 1199, 1999, 4.4, null],
  ["women-24", "Banarasi Festive Lehenga", "Saffron", "Ethnic", 5999, 9999, 4.8, "PREMIUM"],
]);

// ----------------------------------- KIDS ----------------------------------
export const kids = kidsMaker([
  ["kids-01", "Dino Print Cotton T-Shirt", "Tiny Threads", "Boys T-Shirts", 499, 899, 4.6, "BESTSELLER"],
  ["kids-02", "Unicorn Tulle Party Dress", "Tiny Threads", "Girls Dresses", 1299, 2199, 4.7, "TRENDING"],
  ["kids-03", "Pull-On Denim Jeans", "Denim Co.", "Boys Jeans", 899, 1499, 4.4, null],
  ["kids-04", "Fleece Hooded Sweatshirt", "Urban Cubs", "Sweatshirts", 999, 1699, 4.5, null],
  ["kids-05", "Floral Frill Frock", "Tiny Threads", "Girls Dresses", 1099, 1899, 4.6, "NEW"],
  ["kids-06", "Striped Polo T-Shirt", "Greenway Jr", "Boys T-Shirts", 599, 999, 4.3, null],
  ["kids-07", "Soft Cotton Pyjama Set", "Snug", "Sleepwear", 799, 1399, 4.5, "BESTSELLER"],
  ["kids-08", "Velcro Sports Sneakers", "Stride Jr", "Footwear", 1199, 1999, 4.4, null, ["#2563eb", "#dc2626", "#1a1a1a"], SIZES_SHOES],
  ["kids-09", "Denim Dungaree Overalls", "Denim Co.", "Dungarees", 1299, 2199, 4.6, "TRENDING"],
  ["kids-10", "Cartoon Print Shorts", "Greenway Jr", "Boys Shorts", 449, 799, 4.2, null],
  ["kids-11", "Rainbow Leggings Set", "Tiny Threads", "Girls Sets", 899, 1499, 4.5, "NEW"],
  ["kids-12", "Puffer Winter Jacket", "Urban Cubs", "Jackets", 1799, 2999, 4.6, null],
  ["kids-13", "Graphic Joggers", "Stride Jr", "Bottoms", 749, 1299, 4.3, null],
  ["kids-14", "Ethnic Kurta Pyjama Set", "Saffron Jr", "Ethnic", 1499, 2499, 4.7, "PREMIUM"],
  ["kids-15", "Polka Dot Summer Dress", "Tiny Threads", "Girls Dresses", 949, 1599, 4.4, null],
  ["kids-16", "Zip-Up Track Jacket", "Urban Cubs", "Jackets", 1199, 1999, 4.4, "TRENDING"],
  ["kids-17", "Cotton Vest Combo (Pack of 3)", "Snug", "Innerwear", 599, 999, 4.5, "BESTSELLER"],
  ["kids-18", "Glitter Mary Jane Shoes", "Stride Jr", "Footwear", 999, 1699, 4.3, null, ["#f4a8c0", "#c2185b", "#ffffff"], SIZES_SHOES],
  ["kids-19", "Checked Casual Shirt", "Greenway Jr", "Boys Shirts", 799, 1399, 4.4, null],
  ["kids-20", "Embroidered Lehenga Choli", "Saffron Jr", "Ethnic", 2299, 3799, 4.8, "PREMIUM"],
  ["kids-21", "Hooded Bath Robe", "Snug", "Sleepwear", 899, 1499, 4.5, "NEW"],
  ["kids-22", "Printed Co-ord Lounge Set", "Urban Cubs", "Girls Sets", 1099, 1899, 4.4, null],
  ["kids-23", "Cargo Adventure Pants", "Stride Jr", "Bottoms", 949, 1599, 4.3, null],
  ["kids-24", "Animal Hood Onesie", "Snug", "Sleepwear", 1199, 1999, 4.7, "TRENDING"],
]);

export const allProducts = [...men, ...women, ...kids];

export const genderMeta = {
  men: {
    label: "Men",
    tagline: "Sharp staples & everyday essentials",
    hero: "https://picsum.photos/seed/men-hero/1600/700",
    products: men,
  },
  women: {
    label: "Women",
    tagline: "Effortless edits for every occasion",
    hero: "https://picsum.photos/seed/women-hero/1600/700",
    products: women,
  },
  kids: {
    label: "Kids",
    tagline: "Playful, comfy & built to last",
    hero: "https://picsum.photos/seed/kids-hero/1600/700",
    products: kids,
  },
};

export function getProductById(id) {
  return allProducts.find((p) => p.id === id) || null;
}

export function getCategories(gender) {
  const list = genderMeta[gender]?.products || [];
  return [...new Set(list.map((p) => p.category))];
}

export function getRelated(product, count = 4) {
  return allProducts
    .filter((p) => p.gender === product.gender && p.id !== product.id)
    .slice(0, count);
}

export function discountPct(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
