// Demo catalogue for small Indonesian fashion sellers (batik, kebaya, thrift).
// Garment image URLs are placeholders a seller replaces with their own product
// photos; the server only ever sends catalogue URLs to Clothsy, never a URL
// supplied by the browser, so credits cannot be spent on arbitrary images.
const PRODUCTS = [
  { id: "batik-mega", title: "Batik Mega Mendung shirt", seller: "Batik Cirebon Co.", priceIdr: 249000, category: "batik-shirt", sizes: ["S", "M", "L", "XL", "XXL"], stockNote: "Made to order, 3 days", hue: 222, imageUrl: "https://cdn.example.com/fitfirst/batik-mega.jpg" },
  { id: "kebaya-modern", title: "Modern kebaya top", seller: "Studio Laras, Bandung", priceIdr: 389000, category: "kebaya-top", sizes: ["XS", "S", "M", "L"], stockNote: "Only 4 left", hue: 336, imageUrl: "https://cdn.example.com/fitfirst/kebaya-modern.jpg" },
  { id: "thrift-denim", title: "Thrift denim jacket (1 of 1)", seller: "Pasar Senen Finds", priceIdr: 175000, category: "thrift-jacket", sizes: ["L"], stockNote: "One piece only — no size swap", hue: 205, imageUrl: "https://cdn.example.com/fitfirst/thrift-denim.jpg" },
  { id: "linen-relaxed", title: "Relaxed linen shirt", seller: "Nusa Basics", priceIdr: 199000, category: "linen-shirt", sizes: ["S", "M", "L", "XL"], stockNote: "Restocked weekly", hue: 42, imageUrl: "https://cdn.example.com/fitfirst/linen-relaxed.jpg" },
  { id: "dress-batik", title: "Batik wrap dress", seller: "Batik Cirebon Co.", priceIdr: 429000, category: "dress", sizes: ["S", "M", "L"], stockNote: "Hand-dyed, each piece unique", hue: 268, imageUrl: "https://cdn.example.com/fitfirst/dress-batik.jpg" },
  { id: "hoodie-oversize", title: "Oversize hoodie", seller: "Nusa Basics", priceIdr: 229000, category: "hoodie", sizes: ["M", "L", "XL", "XXL"], stockNote: "Unisex cut", hue: 160, imageUrl: "https://cdn.example.com/fitfirst/hoodie-oversize.jpg" },
];
const byId = (id) => PRODUCTS.find((p) => p.id === id) || null;
module.exports = { PRODUCTS, byId };
