// -------------------- START: Product Detail Data --------------------
// product id অনুযায়ী বাড়তি তথ্য, না থাকলে page নিজে default ব্যবহার করবে
export const productDetails = {
  3: {
    oldPrice: 236,
    description:
      "A roomy everyday tote in full-grain pebbled leather that softens beautifully with time. Unlined interior, magnetic closure and an inner zip pocket for the essentials.",
    gallery: [
      "/images/products/mara-tote-detail.png",
      "/images/products/mara-tote-leather.png",
      "/images/products/mara-tote-model.png",
      "/images/banners/hero-model.jpg",
    ],
    colorOptions: [
      { name: "Caramel", hex: "#a96a38" },
      { name: "Black", hex: "#121210" },
      { name: "Sand", hex: "#d8c3a5" },
      { name: "Chocolate", hex: "#5d4030" },
    ],
    sizeOptions: [
      { name: "Mini", note: "24 × 18 cm" },
      { name: "Standard", note: "36 × 30 cm" },
      { name: "Large", note: "44 × 36 cm" },
    ],
    details: [
      "Full-grain Italian pebbled leather, vegetable tanned",
      'Fits a 16" laptop · Magnetic snap closure',
      "Inner zip pocket + 2 slip pockets",
      "Ethically made in Portugal",
    ],
  },
};
// -------------------- END: Product Detail Data --------------------
