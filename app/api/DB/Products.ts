import { ProductSchema } from "@/app/Types/ProductSchema";

const MoreProducts: ProductSchema[] = [
  // ================= MEN SHIRTS =================
  {
    id: "sku_101",
    title: "U.S. Polo Assn. Casual Check Shirt",
    imageUrl: "https://api.unsplash.com/search/photos?query=Casual_Check_shirts&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=Casual_Check_shirts&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Casual_Check_shirts&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Casual_Check_shirts&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw"
    ],
    category: "Men Shirt",
    sizesAvailable: ["S", "M", "L", "XL"],
    brand: "U.S. Polo Assn.",
    mrp: 2199,
    offerPrice: 1299,
    discountPercent: 41,
    rating: 4.4,
    totalRatings: 5300,
    numberOfBuys: 8400,
    model: "Slim Fit Checkered Shirt"
  },

  {
    id: "sku_102",
    title: "Roadster Solid Casual Shirt",
    imageUrl:
      "https://api.unsplash.com/search/photos?query=Roadster_Tshirt&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=Roadster_Tshirt&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Roadster_Tshirt&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Roadster_Tshirt&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    ],
    category: "Men Shirt",
    sizesAvailable: ["M", "L", "XL"],
    brand: "Roadster",
    mrp: 1499,
    offerPrice: 799,
    discountPercent: 47,
    rating: 4.2,
    totalRatings: 3200,
    numberOfBuys: 5600,
    model: "Men Solid Casual Shirt"
  },

  // ================= MEN JEANS =================
  {
    id: "sku_201",
    title: "Levi's Slim Fit Blue Jeans",
    imageUrl:
      "https://api.unsplash.com/search/photos?query=Levi's_Jeans&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=Levi's_Jeans&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Levi's_Jeans&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Levi's_Jeans&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    ],
    category: "Men Jeans",
    sizesAvailable: ["30", "32", "34", "36"],
    brand: "Levi's",
    mrp: 3999,
    offerPrice: 2499,
    discountPercent: 38,
    rating: 4.5,
    totalRatings: 9800,
    numberOfBuys: 12000,
    model: "511 Slim Fit Jeans"
  },

  // ================= WOMEN TOPS =================
  {
    id: "sku_301",
    title: "H&M Ribbed Crop Top",
    imageUrl:
      "https://api.unsplash.com/search/photos?query=HM_CROP_TOP&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=HM_CROP_TOP&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=HM_CROP_TOP&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=HM_CROP_TOP&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    ],
    category: "Women Top",
    sizesAvailable: ["XS", "S", "M", "L"],
    brand: "H&M",
    mrp: 799,
    offerPrice: 599,
    discountPercent: 25,
    rating: 4.3,
    totalRatings: 4100,
    numberOfBuys: 6700,
    model: "Ribbed Cotton Crop Top"
  },

  // ================= WOMEN DRESSES =================
  {
    id: "sku_401",
    title: "ZARA Floral Midi Dress",
    imageUrl:
      "https://api.unsplash.com/search/photos?query=ZARA_DRESS&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=ZARA_DRESS&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=ZARA_DRESS&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=ZARA_DRESS&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    ],
    category: "Women Dress",
    sizesAvailable: ["S", "M", "L", "XL"],
    brand: "ZARA",
    mrp: 4590,
    offerPrice: 3290,
    discountPercent: 28,
    rating: 4.6,
    totalRatings: 2800,
    numberOfBuys: 3900,
    model: "Floral Print Midi Dress"
  },

  // ================= SHOES =================
  {
    id: "sku_501",
    title: "Nike Revolution 6 Running Shoes",
    imageUrl:
      "https://api.unsplash.com/search/photos?query=Nike_Shoes&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    images: [
      "https://api.unsplash.com/search/photos?query=Nike_Shoes&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Nike_Shoes&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
      "https://api.unsplash.com/search/photos?query=Nike_Shoes&client_id=S7_tmB_5frQiZWkfNw1gunMgyQw9c4DtJD0KRpOo7Jw",
    ],
    category: "Shoes",
    sizesAvailable: ["7", "8", "9", "10", "11"],
    brand: "Nike",
    mrp: 3695,
    offerPrice: 2995,
    discountPercent: 19,
    rating: 4.5,
    totalRatings: 15000,
    numberOfBuys: 21000,
    model: "Revolution 6 Running Shoes"
  }
];

export default MoreProducts;