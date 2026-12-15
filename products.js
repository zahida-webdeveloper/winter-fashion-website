// =========================================
// PRODUCTS DATA - sab products ki detail yahin likhi hai
// Naya product add karna ho to ek aur { ... } block bana do.
// image ka naam wahi likho jo tumhare folder mein hai.
// =========================================
const products = [
  {
    id: 1,
    name: "Camel Wrap Coat",
    category: "coats",
    price: 18500,
    image: "img1.webp",
    colors: ["brown", "dark", "cream"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: true,
    description: "A warm wrap coat with a relaxed fit. Easy to style over a sweater on cold mornings."
  },
  {
    id: 2,
    name: "Long Wool Coat",
    category: "coats",
    price: 21000,
    image: "long-coat.webp",
    colors: ["dark", "brown"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: false,
    description: "A long, elegant coat that keeps you warm from shoulder to knee."
  },
  {
    id: 3,
    name: "Quilted Puffer Jacket",
    category: "jackets",
    price: 12500,
    image: "short-jacket.webp",
    colors: ["dark", "brown"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: true,
    description: "A light quilted jacket for everyday winter wear, easy to carry and easy to wear."
  },
  {
    id: 4,
    name: "Short Bomber Jacket",
    category: "jackets",
    price: 11000,
    image: "bomber-jacket.webp",
    colors: ["brown", "dark"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: false,
    description: "A short, comfortable jacket with a modern shape. Great with jeans or trousers."
  },
  {
    id: 5,
    name: "Cable Knit Sweater",
    category: "sweaters",
    price: 6500,
    image: "knit-sweater.webp",
    colors: ["cream", "brown"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: true,
    description: "A soft cable knit sweater with a cosy feel, made for layering."
  },
  {
    id: 6,
    name: "Turtleneck Sweater",
    category: "sweaters",
    price: 5800,
    image: "neck-sweater.webp",
    colors: ["cream", "dark"],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: false,
    description: "A simple turtleneck that keeps your neck warm and looks neat under any coat."
  },
  {
    id: 7,
    name: "Woollen Shawl",
    category: "shawls",
    price: 4500,
    image: "img4.webp",
    colors: ["brown", "cream", "dark"],
    sizes: ["One Size"],
    bestSeller: true,
    description: "A large, soft shawl that can be wrapped around the shoulders or over the head."
  },
  {
    id: 8,
    name: "Soft Knit Scarf",
    category: "shawls",
    price: 2800,
    image: "knit-scarf.webp",
    colors: ["cream", "brown"],
    sizes: ["One Size"],
    bestSeller: false,
    description: "A soft knit scarf that adds warmth and a little style to any winter outfit."
  }
];

// category ke naam jo screen par dikhte hain
const categoryNames = {
  coats: "Coats",
  jackets: "Jackets",
  sweaters: "Sweaters",
  shawls: "Shawls & Scarves"
};

// colour ke naam
const colorNames = {
  brown: "Brown",
  dark: "Black",
  cream: "Cream"
};