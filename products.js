// ==========================================================
// LOVBYTWO CATALOGUE DATA  -  edit this file to manage products
// ==========================================================
//
// To add a product: copy one block, change the details, keep the comma.
//   id           : unique code shown to customers and sent on WhatsApp
//   category     : "jewellery" | "bouquets" | "hampers"
//   subcategory  : (jewellery only) "earrings" | "cuffs" | "anklets" |
//                  "necklaces" | "bracelets" | "rings"
//   price        : number only, in INR (no ₹ sign, no commas)
//   availability : "In Stock" | "Made to Order" | "Out of Stock"
//   image        : your photo, e.g. "images/lbt-j001.jpg"
//                  (leave "" to show the category placeholder)
//
// NOTE: names, prices and descriptions below are SAMPLE data.
// Replace them with your real products.

const WHATSAPP_NUMBER = "918156816805"; // country code + number, no + or spaces

const CATEGORIES = [
  {
    id: "jewellery",
    label: "Jewellery",
    placeholder: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "bouquets",
    label: "Handmade Bouquets",
    placeholder: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "hampers",
    label: "Customised Hampers",
    placeholder: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85"
  }
];

// Sections inside a category. The order here is the order shown on the website.
// A section only appears once it has at least one product.
const SUBCATEGORIES = {
  jewellery: [
    { id: "earrings",  label: "Earrings" },
    { id: "cuffs",     label: "Cuffs" },
    { id: "anklets",   label: "Anklets" },
    { id: "necklaces", label: "Necklaces" },
    { id: "bracelets", label: "Bracelets" },
    { id: "rings",     label: "Rings" }
  ]
};

const PRODUCTS = [
  // ---------- JEWELLERY ----------
  {
    id: "LBT-J0E1",
    name: "Hoop Anti-Tarnish Earring",
    category: "jewellery",
    subcategory: "earrings",
    description: "Lightweight Earring.",
    price: 140,
    availability: "In Stock",
    image: "hoop1.jpeg"
  },
  
  {
    id: "LBT-J0E2",
    name: "Square Hoop Earring",
    category: "jewellery",
    subcategory: "earrings",
    description: "A pair of square hoop earrings with a polished finish.",
    price: 160,
    availability: "In Stock",
    image: "hoop2.jpeg"
  },
  {
    id: "LBT-J0E3",
    name: "Tarnished Leaf Earring",
    category: "jewellery",
    subcategory: "earrings",
    description: "A pair of cute leafs",
    price: 160,
    availability: "Out of Stock",
    image: "hoop3.jpeg"
  },
  {
    id: "LBT-J0C1",
    name: "Textured Gold-Tone Cuff",
    category: "jewellery",
    subcategory: "cuffs",
    description: "An adjustable statement cuff with a hand-finished texture.",
    price: 150,
    availability: "In Stock",
    image: "cuff1.jpeg"
  },
  {
    id: "LBT-J0C2",
    name: "Textured Gold-Tone Cuff",
    category: "jewellery",
    subcategory: "cuffs",
    description: "An adjustable statement cuff with a hand-finished texture.",
    price: 150,
    availability: "Out of Stock",
    image: "cuff2.jpeg"
  },
  {
    id: "LBT-J0A1",
    name: "Snake-Chain Anklet",
    category: "jewellery",
    subcategory: "anklets",
    description: "A snake-chain anklet, perfect for Everyday.",
    price: 299,
    availability: "In Stock",
    image: "A1.jpeg"
  },
  {
    id: "LBT-J0N1",
    name: "Anti-Tarnish Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A delicate minimal chain, perfect for everyday elegance.",
    price: 110,
    availability: "In Stock",
    image: "n1.jpeg"
  },
  {
    id: "LBT-J0N2",
    name: "Anti-Tarnish Knotted Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A minimal knotted chain, perfect for everyday elegance.",
    price: 250,
    availability: "Out of Stock",
    image: "n2.jpeg"
  },
  {
    id: "LBT-J0N3",
    name: "Anti-Tarnish Layered Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A minimal double-layered chain, perfect for everyday elegance.",
    price: 300,
    availability: "In Stock",
    image: "n3.jpeg"
  },
  {
    id: "LBT-J0N4",
    name: "Black Stone Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A black stone necklace, perfect for everyday elegance.",
    price: 300,
    availability: "In Stock",
    image: "n4.jpeg"
  },
  {
    id: "LBT-J0N5",
    name: "Blush-Pink Stone Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A blush pink stone necklace, perfect for everyday elegance.",
    price: 300,
    availability: "Out of Stock",
    image: "n5.jpeg"
  },
  {
    id: "LBT-J0N5",
    name: "Dove charm Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    description: "A dove charm necklace, perfect for everyday elegance.",
    price: 100,
    availability: "In Stock",
    image: "n6.jpeg"
  },
  {
    id: "LBT-J006",
    name: "Charoite chip Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "Blue charoite chips strung together to create a unique bracelet.",
    price: 180,
    availability: "In Stock",
    image: "br1.jpeg"
  },

{
    id: "LBT-J007",
    name: "Rapunzal Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "A unique bracelet featuring Rapunzal stones.",
    price: 340,
    availability: "Out of Stock",
    image: "br2.jpeg"
  },
  {
    id: "LBT-J009",
    name: "Charoite chip Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "yellow charoite chips strung together to create a unique bracelet.",
    price: 180,
    availability: "in Stock",
    image: "br3.jpeg"
  },

   {
    id: "LBT-J0010",
    name: "Charoite chip Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "Blush pink charoite chips strung together to create a unique bracelet.",
    price: 180,
    availability: "in Stock",
    image: "br4.jpeg"
  },

   {
    id: "LBT-J0011",
    name: "Warm crystal Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "Bracelet filled with warm stones",
    price: 80,
    availability: "in Stock",
    image: "br5.jpeg"
  },
  {
    id: "LBT-J008",
    name: "Floral bead Bracelet",
    category: "jewellery",
    subcategory: "bracelets",
    description: "Bracelet eith beads and flowers.",
    price: 90,
    availability: "In Stock",
    image: "br6.jpeg"
  },
  {
    id: "LBT-J007",
    name: "Stone Ring",
    category: "jewellery",
    subcategory: "rings",
    description: "A simple adjustable ring with stones.",
    price: 149,
    availability: "In Stock",
    image: "r1.jpeg"
  },

  // ---------- HANDMADE BOUQUETS ----------
  {
    id: "LBT-B001",
    name: "pipe cleaner Bouquet",
    category: "bouquets",
    description: "A handmade bouquet of red Lillies created using pipe cleaners.",
    price: 400,
    availability: "Customiable",
    image: "SaveInta.com_658907214_17879071548580633_2756471595576980092_n.jpg"
  },
  {
    id: "LBT-B002",
    name: "Foam Flower Bouquet",
    category: "bouquets",
    description: "A vibrant bouquet of foam flowers, perfect for gifting.",
    price: 190,
    availability: "Customisable",
    image: "bouquet1.jpeg"
  },
  {
    id: "LBT-B003",
    name: "Foam Rose Bouquet",
    category: "bouquets",
    description: "A romantic bouquet of foam roses, ideal for anniversaries and special occasions.",
    price: 190,
    availability: "Customisable",
    image: "b2.jpeg"
  },
   {
    id: "LBT-B004",
    name: "Tulip Bouquet",
    category: "bouquets",
    description: "A vibrant bouquet of foam tulips, perfect for gifting.",
    price: 390,
    availability: "Customisable",
    image: "b3.jpeg"
  },
   {
    id: "LBT-B005",
    name: "Sunflower Bouquet",
    category: "bouquets",
    description: "The perfect bouquet of sunflowers, ideal for brightening someone's day.",
    price: 450,
    availability: "Customisable",
    image: "b5.jpeg"
  },
  {
    id: "LBT-B006",
    name: "Lilly Bouquet",
    category: "bouquets",
    description: "The perfect bouquet of lilies, ideal for expressing love and affection.",
    price: 549,
    availability: "Customisable",
    image: "b6.jpeg"
  },
  {
    id: "LBT-B007",
    name: "Foam Rose Bouquet",
    category: "bouquets",
    description: "The perfect bouquet of foam roses, ideal for expressing love and affection.",
    price: 600,
    availability: "Customisable",
    image: "b7.jpeg"
  },
  {
    id: "LBT-B008",
    name: "Fresh Rose Bouquet",
    category: "bouquets",
    description: "The perfect bouquet of fresh roses, ideal for expressing love and affection.",
    price: 500,
    availability: "Customisable",
    image: "b8.jpeg"
  },

  // ---------- CUSTOMISED HAMPERS ----------
  {
    id: "LBT-H001",
    name: "Birthday Surprise Hamper",
    category: "hampers",
    description: "A cheerful box of treats and keepsakes, personalised with a here likes.",
    price: 1399,
    availability: "Customisable",
    image: "h1.jpeg"
  },
  {
    id: "LBT-H002",
    name: "Birthday Hamper",
    category: "hampers",
    description: "A cute birthday hamper for a cute person.",
    price: 600,
    availability: "customisable",
    image: "h2.jpeg"
  },
  {
    id: "LBT-H003",
    name: "Anniversary Hamper For her",
    category: "hampers",
    description: "A customised hamper to celebrate anniversaries and milestones.",
    price: 1600,
    availability: "Customisable",
    image: "h3.jpeg"
  }
];