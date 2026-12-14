// RT Trends Storefront - Replica of https://rt-trends.cartpe.in/shop?c=hoodies
const STORE_CONFIG = {
  storeName: "rt trends",
  whatsappNumber: "916352322553",
  totalHoodiesCount: 481,
  perPage: 16,
  cdnProductBase: "images/products/",
  cdnCategoryBase: "images/categories/",
  fallbackCategoryImg: "images/no_product_image.png",
  siteOrigin: "https://rt-trends.cartpe.in"
};

const CATEGORIES = [
  {
    "id": 11,
    "name": "T-Shirts",
    "slug": "t-shirts-cloths-top-wear-men",
    "image": "6a2bc796a71ed.png"
  },
  {
    "id": 12,
    "name": "Shirts",
    "slug": "shirts-clothes-top-wear-men",
    "image": "6a2bc8f274a9d.png"
  },
  {
    "id": 20,
    "name": "Jeans",
    "slug": "jeans",
    "image": "6a2bcc3ad530a.png"
  },
  {
    "id": 50,
    "name": "Sunglasses",
    "slug": "sunglasses-eye-wear-men",
    "image": "e535794210ce495931aeb59cf68c43e2.jpeg"
  },
  {
    "id": 832,
    "name": "Men’s Shoe",
    "slug": "men-rsquo-s-shoe-footwear",
    "image": "6a2bb5e1c16b3.png"
  },
  {
    "id": 69,
    "name": "Mens Watch",
    "slug": "mens-watch",
    "image": "6a2bc95b9479a.png"
  },
  {
    "id": 157,
    "name": "Ladies Watch",
    "slug": "ladies-watch-watches",
    "image": "6ab3673ebd41d.jpg"
  },
  {
    "id": 84,
    "name": "Hoodies",
    "slug": "hoodies",
    "image": "6a2bce20552eb.png"
  },
  {
    "id": 980,
    "name": "Sweatshirts",
    "slug": "sweatshirts-men-men",
    "image": "6a2ba17dcbd7a.png"
  },
  {
    "id": 978,
    "name": "Premium sweatshirts",
    "slug": "premium-sweatshirts-men",
    "image": "6a2ba1e99ae2f.png"
  },
  {
    "id": 977,
    "name": "Premium Track Suits",
    "slug": "premium-track-suits-men",
    "image": "6a2bd63834623.png"
  },
  {
    "id": 15,
    "name": "Jackets",
    "slug": "jackets",
    "image": "6a2bd05b9bd64.png"
  },
  {
    "id": 21,
    "name": "Track Pants",
    "slug": "track-pants",
    "image": "6a2bcdaa8470b.png"
  },
  {
    "id": 22,
    "name": "Trousers",
    "slug": "trousers",
    "image": "6a2bd6648d04c.png"
  },
  {
    "id": 24,
    "name": "Cargos",
    "slug": "cargos",
    "image": "6a2bdba493c00.png"
  },
  {
    "id": 140,
    "name": "Cap",
    "slug": "cap",
    "image": "6a2bdaa43f991.png"
  },
  {
    "id": 450,
    "name": "Watches For Her",
    "slug": "watches-for-her-watches",
    "image": "6a2bd9f92b575.png"
  },
  {
    "id": 120,
    "name": "Hand bags",
    "slug": "hand-bags",
    "image": "6a2bcfbbde64d.png"
  },
  {
    "id": 23,
    "name": "Shorts and 3/4ths",
    "slug": "shorts-amp-3-4ths",
    "image": "6a2c026c6a5ec.png"
  },
  {
    "id": 447,
    "name": "Sunglasses and Frames",
    "slug": "sunglasses-amp-frames-eye-wear-men",
    "image": "6a2bcac4d7269.png"
  },
  {
    "id": 123,
    "name": "Wallet",
    "slug": "wallet",
    "image": "6a2bd28384d08.png"
  },
  {
    "id": 840,
    "name": "Perfume For Men",
    "slug": "perfume-1",
    "image": "6a2bae9499077.png"
  },
  {
    "id": 111,
    "name": "Ladies Sunglasses",
    "slug": "sunglasses-eye-wear-women",
    "image": "6a2bd129ce60e.png"
  },
  {
    "id": 124,
    "name": "Belts",
    "slug": "belts",
    "image": "6a2bd5b782368.png"
  },
  {
    "id": 838,
    "name": "Perfume For Women",
    "slug": "perfume-for-women-fragrance",
    "image": "6a2bb3378cd0d.png"
  },
  {
    "id": 1004,
    "name": "socks",
    "slug": "socks--",
    "image": "6a2ba699520fd.png"
  },
  {
    "id": 363,
    "name": "Luxury Watch Collection",
    "slug": "luxury-watch-collection-watches",
    "image": "6a2bd424a2894.png"
  },
  {
    "id": 51,
    "name": "Frames",
    "slug": "frames-eye-wear-men",
    "image": "6a2bdb32b4de3.png"
  },
  {
    "id": 1013,
    "name": "Premium sunglass",
    "slug": "premium-sunglass-",
    "image": "6a2b9b38c03fd.png"
  },
  {
    "id": 440,
    "name": "Women's Shoes",
    "slug": "ladies-shoes-footwear-women",
    "image": "6a2bdc34209e5.png"
  },
  {
    "id": 560,
    "name": "Flipflops/Crocs",
    "slug": "flipflops-footwear",
    "image": "6a2bd7697b723.png"
  },
  {
    "id": 244,
    "name": "Premium Shoes",
    "slug": "premium-shoes-footwear",
    "image": "6a2bd5a91364a.png"
  },
  {
    "id": 1014,
    "name": "Premium Shoes",
    "slug": "premium-womens-shoes-footwear",
    "image": "6a2ba5660979a.png"
  },
  {
    "id": 38,
    "name": "Sandals/Chappal",
    "slug": "sandals-chappal",
    "image": "6a2bde26db1b3.png"
  },
  {
    "id": 1012,
    "name": "Junior Vibes",
    "slug": "junior-vibes-kids-products",
    "image": "6a2ba5a28e5f2.png"
  },
  {
    "id": 539,
    "name": "Fragrance",
    "slug": "fragrance-fragrance-fragrance",
    "image": "6a2be2a1b2acc.png"
  },
  {
    "id": 543,
    "name": "Fragrance Gift Set",
    "slug": "fragrance-gift-set-fragrance",
    "image": "6a2be0797588c.png"
  },
  {
    "id": 1009,
    "name": "Premium Article",
    "slug": "premium-article-",
    "image": "categorydemo.jpg"
  },
  {
    "id": 997,
    "name": "perfume combo",
    "slug": "perfume-combo-perfume-for-men-fragrance",
    "image": "6a2ba09a291ff.png"
  },
  {
    "id": 1017,
    "name": "loafers",
    "slug": "loafers-footwear-men-footwear",
    "image": "6a2ba34a5c1cf.png"
  },
  {
    "id": 602,
    "name": "Stoles",
    "slug": "stoles-clothing",
    "image": "6a2bedbf60fbe.png"
  },
  {
    "id": 456,
    "name": "Wallets and Belts",
    "slug": "wallets-amp-belts-men-accessories",
    "image": "6a2bd2fc2b2ea.png"
  },
  {
    "id": 774,
    "name": "Sling Bag ",
    "slug": "sling-bag-genuine-leather-products",
    "image": "6a2bde9f6fdfd.png"
  },
  {
    "id": 117,
    "name": "Loafers Or Formals",
    "slug": "loafers",
    "image": "6a2bd9f261f01.png"
  },
  {
    "id": 125,
    "name": "Laptop Bags",
    "slug": "laptop-bags",
    "image": "6a2bdcb3c34df.png"
  },
  {
    "id": 158,
    "name": "BAG PACK",
    "slug": "bag-pack-bags",
    "image": "6a2bd903548a4.png"
  },
  {
    "id": 825,
    "name": "Pant Shirt Combo Pair",
    "slug": "pant-shirt-combo-pair-premium-men-s-clothing",
    "image": "6a2bdf7296abf.png"
  },
  {
    "id": 369,
    "name": "Duffel Bag",
    "slug": "duffel-bag-men-s-accessories",
    "image": "6a2bcf9bbbd88.png"
  },
  {
    "id": 57,
    "name": "Belt",
    "slug": "belt",
    "image": "5c59943e6a7a8.jpg"
  },
  {
    "id": 991,
    "name": "exclusive offer topwear",
    "slug": "exclusive-offer-topwear",
    "image": "6a2b9ee3ecf68.png"
  },
  {
    "id": 40,
    "name": "Tops",
    "slug": "tops",
    "image": "6a2be1a50e51c.png"
  },
  {
    "id": 41,
    "name": "Women's T-Shirts",
    "slug": "t-shirts-clothing-women",
    "image": "6a2bc8288f7a9.png"
  },
  {
    "id": 532,
    "name": "Scarf",
    "slug": "scarf-women",
    "image": "6a2be015c43d4.png"
  },
  {
    "id": 42,
    "name": "Women's Shirts",
    "slug": "shirts-clothing-women",
    "image": "6a2bc91e2caae.png"
  },
  {
    "id": 1015,
    "name": "sale",
    "slug": "sale--",
    "image": "6a2be22d92c78.png"
  },
  {
    "id": 1005,
    "name": "Cord Sets",
    "slug": "cord-sets1",
    "image": "6a2b9b9bbc2a3.png"
  }
];

const PRODUCTS = [
  {
    "id": 815261666,
    "name": "Balm Zipper Jacket Navy K180-NY",
    "slug": "balm-zipper-jacket-navy-k180-ny-npi815318336-rt-trends",
    "image": "6b1e6d89c0d7a0.png",
    "price": 1550,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L"
    ],
    "order": 0
  },
  {
    "id": 815261665,
    "name": "Balm Zipper Jacket White K180-WH",
    "slug": "balm-zipper-jacket-white-k180-wh-npi815318436-rt-trends",
    "image": "6b1e6d802f4060.png",
    "price": 1550,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L",
      "XL",
      "XXL",
      "M"
    ],
    "order": 1
  },
  {
    "id": 815242333,
    "name": "Ferr_ari Mens Jacket Red K181-RD",
    "slug": "ferr-ari-mens-jacket-red-k181-rd-npi815320036-rt-trends",
    "image": "6b1e6a841fde30.jpg",
    "price": 1100,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL"
    ],
    "order": 2
  },
  {
    "id": 815242331,
    "name": "Ferr_ari Mens Jacket White K181-WH",
    "slug": "ferr-ari-mens-jacket-white-k181-wh-npi815317236-rt-trends",
    "image": "6b1e6a7bea38c0.jpg",
    "price": 1100,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XL",
      "L",
      "M"
    ],
    "order": 3
  },
  {
    "id": 815169301,
    "name": "Balm Hoodies White K187-WH",
    "slug": "balm-hoodies-white-k187-wh-npi815220435-rt-trends",
    "image": "6b1e62627fa501.jpg",
    "price": 1100,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XL",
      "L",
      "M"
    ],
    "order": 4
  },
  {
    "id": 815169299,
    "name": "Balm Hoodies Navy K187-NY",
    "slug": "balm-hoodies-navy-k187-ny-npi815220335-rt-trends",
    "image": "6b1e624f7cf681.jpg",
    "price": 1100,
    "oldPrice": 32000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 5
  },
  {
    "id": 814333704,
    "name": "Ami  Embroidery Logo Black Premium Hoodie F3504-BL",
    "slug": "ami-embroidery-logo-black-premium-hoodie-f3504-bl-npi814334463-rt-trends",
    "image": "94fcd94e-eaab-4084-ad83-dca180414a60.webp",
    "price": 1349,
    "oldPrice": 4998,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M",
      "XL",
      "XXL"
    ],
    "order": 6
  },
  {
    "id": 813829375,
    "name": "On Cloud Black Back Print Premium Zipper Hoodie F5263-B2",
    "slug": "on-cloud-black-back-print-premium-zipper-hoodie-f5236-b2-npi813830225-rt-trends",
    "image": "6b1d0da4ed1f60.jpeg",
    "price": 1399,
    "oldPrice": 4998,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L",
      "XL"
    ],
    "order": 7
  },
  {
    "id": 813791071,
    "name": "On Cloud Grey Back Print Premium Zipper Hoodie F5263-G3",
    "slug": "on-cloud-grey-back-print-premium-zipper-hoodie-f5236-g3-npi813794474-rt-trends",
    "image": "6b1d0d11402290.jpeg",
    "price": 1399,
    "oldPrice": 4998,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M",
      "XL",
      "L"
    ],
    "order": 8
  },
  {
    "id": 812765483,
    "name": "RL WINTER T SHIRTS BLACK M436-BK",
    "slug": "rl-winter-t-shirts-black-m436-bk-npi813385601-rt-trends",
    "image": "6b1bfea16db920.png",
    "price": 1200,
    "oldPrice": 28000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 9
  },
  {
    "id": 812765382,
    "name": "R L POLO NECK T-SHIRT NAVY M440-N",
    "slug": "r-l-polo-neck-t-shirt-navy-m440-n-npi813398701-rt-trends",
    "image": "6b1bfea07c2263.png",
    "price": 1400,
    "oldPrice": 29000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL"
    ],
    "order": 10
  },
  {
    "id": 812765280,
    "name": "R L POLO NECK T-SHIRT RED M440-R",
    "slug": "r-l-polo-neck-t-shirt-red-m440-r-npi813385501-rt-trends",
    "image": "6b1bfe9fb32b50.png",
    "price": 1400,
    "oldPrice": 29000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL"
    ],
    "order": 11
  },
  {
    "id": 812765079,
    "name": "TOMY ZIPPER JACKET BLUE M439-OL",
    "slug": "tomy-zipper-jacket-blue-m439-ol-npi813402201-rt-trends",
    "image": "6b1bfe9aa29aa0.jpg",
    "price": 1400,
    "oldPrice": 29000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 12
  },
  {
    "id": 812763970,
    "name": "RL WINTER T SHIRTS GREY M436-GY",
    "slug": "rl-winter-t-shirts-grey-m436-gy-npi813385301-rt-trends",
    "image": "6b1bfe5ecdf920.png",
    "price": 1200,
    "oldPrice": 28000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L"
    ],
    "order": 13
  },
  {
    "id": 812763790,
    "name": "CK HOODIES BLACK M425-BK",
    "slug": "ck-hoodies-black-m425-bk-npi813416544-rt-trends",
    "image": "6b1bfe5e024f50.png",
    "price": 1100,
    "oldPrice": 27000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL"
    ],
    "order": 14
  },
  {
    "id": 812763389,
    "name": "RL WINTER T SHIRTS WINE M436-WN",
    "slug": "rl-winter-t-shirts-wine-m436-wn-npi813385401-rt-trends",
    "image": "6b1bfe59b90220.png",
    "price": 1200,
    "oldPrice": 28000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 15
  },
  {
    "id": 812750583,
    "name": "LV IMP JACKET ORANGE M419-OG",
    "slug": "lv-imp-jacket-orange-m419-og-npi813386601-rt-trends",
    "image": "6b1bfd9053f430.jpg",
    "price": 1500,
    "oldPrice": 35000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL",
      "XL",
      "L",
      "M"
    ],
    "order": 16
  },
  {
    "id": 812750580,
    "name": "LV IMP JACKET RED M419-RD",
    "slug": "lv-imp-jacket-red-m419-rd-npi813386701-rt-trends",
    "image": "6b1bfd83eee800.jpg",
    "price": 1500,
    "oldPrice": 35000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 17
  },
  {
    "id": 812724705,
    "name": "LV IMP JACKET BROWN M419-BR",
    "slug": "lv-imp-jacket-brown-m419-br-npi813386501-rt-trends",
    "image": "6b1bfa6339abc0.jpg",
    "price": 1500,
    "oldPrice": 35000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL",
      "M",
      "L",
      "XL"
    ],
    "order": 18
  },
  {
    "id": 812724704,
    "name": "RL Polo Zipper Jacket White K173-W",
    "slug": "rl-polo-zipper-jacket-white-k173-w-npi813385101-rt-trends",
    "image": "6b1bfa623e8510.jpg",
    "price": 999,
    "oldPrice": 25000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M",
      "XL"
    ],
    "order": 19
  },
  {
    "id": 812724700,
    "name": "LV IMP JACKET BLUE M419-BL",
    "slug": "lv-imp-jacket-blue-m419-bl-npi813386401-rt-trends",
    "image": "6b1bfa5325e530.jpg",
    "price": 1500,
    "oldPrice": 35000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L",
      "XXL",
      "XL"
    ],
    "order": 20
  },
  {
    "id": 812723531,
    "name": "BALM SWEAT TSHIRT WHITE M444-WH",
    "slug": "balm-sweat-tshirt-white-m444-wh-npi813402401-rt-trends",
    "image": "6b1bfa4547d280.jpg",
    "price": 1300,
    "oldPrice": 28000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "XXL",
      "L",
      "XL"
    ],
    "order": 21
  },
  {
    "id": 812719969,
    "name": "DIO JACKET CREAM M422-CR",
    "slug": "dio-jacket-cream-m422-cr-npi813461662-rt-trends",
    "image": "6b1bf97b7c6841.jpg",
    "price": 2000,
    "oldPrice": 30000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "M"
    ],
    "order": 22
  },
  {
    "id": 812719632,
    "name": "DIO JACKET GREEN M422-GR",
    "slug": "dio-jacket-green-m422-gr-npi813461762-rt-trends",
    "image": "6b1bf97071b0e0.jpg",
    "price": 2000,
    "oldPrice": 30000,
    "stock": 1,
    "categorySlug": "hoodies",
    "sizes": [
      "L",
      "XXL",
      "M"
    ],
    "order": 23
  }
];

const ALL_SIZES = ["M", "L", "XL", "XXL"];

const state = {
  selectedCategories: ["hoodies"],
  selectedSizes: [],
  categorySearch: "",
  search: "",
  orderby: "featured",
  minPrice: 0,
  maxPrice: 20000,
  visibleCount: STORE_CONFIG.perPage,
  sizeExpanded: false,
  wishlistOnly: false,
  wishlist: new Set(JSON.parse(localStorage.getItem("rt_wishlist") || "[]")),
  cart: JSON.parse(localStorage.getItem("rt_cart") || "[]"),
  activeQuickViewProduct: null,
  activeQuickViewSize: null
};

// DOM Elements
const els = {
  mainHeader: document.getElementById("mainHeader"),
  mobileMenuOpen: document.getElementById("mobileMenuOpen"),
  mobileMenuClose: document.getElementById("mobileMenuClose"),
  mainNavMenu: document.getElementById("mainNavMenu"),
  menuOverlay: document.getElementById("menuOverlay"),
  headerCategoryDropdown: document.getElementById("headerCategoryDropdown"),
  headerSearchToggle: document.getElementById("headerSearchToggle"),
  headerSearchBox: document.getElementById("headerSearchBox"),
  headerSearchInput: document.getElementById("headerSearchInput"),
  headerSearchSubmit: document.getElementById("headerSearchSubmit"),
  headerSearchClose: document.getElementById("headerSearchClose"),
  userMenuBtn: document.getElementById("userMenuBtn"),
  userDropdown: document.getElementById("userDropdown"),
  wishlistHeaderBtn: document.getElementById("wishlistHeaderBtn"),
  cartOpenBtn: document.getElementById("cartOpenBtn"),
  cartBadgeCount: document.getElementById("cartBadgeCount"),

  sideFilter: document.getElementById("sideFilter"),
  filterOverlay: document.getElementById("filterOverlay"),
  filterCloseBtn: document.getElementById("filterCloseBtn"),
  clearAllDesktop: document.getElementById("clearAllDesktop"),
  activeFilterChips: document.getElementById("activeFilterChips"),
  categorySearchInput: document.getElementById("categorySearchInput"),
  categorySearchClear: document.getElementById("categorySearchClear"),
  categoryChecklist: document.getElementById("categoryChecklist"),
  sizeToggleHeader: document.getElementById("sizeToggleHeader"),
  sizeToggleIcon: document.getElementById("sizeToggleIcon"),
  sizeAccordionBody: document.getElementById("sizeAccordionBody"),
  sizeChecklist: document.getElementById("sizeChecklist"),
  priceMinSlider: document.getElementById("priceMinSlider"),
  priceMaxSlider: document.getElementById("priceMaxSlider"),
  priceRangeFill: document.getElementById("priceRangeFill"),
  priceRangeValue: document.getElementById("priceRangeValue"),

  mobileFilterBtn: document.getElementById("mobileFilterBtn"),
  mobileFilterBadge: document.getElementById("mobileFilterBadge"),
  mobileClearFiltersBtn: document.getElementById("mobileClearFiltersBtn"),
  mobileApplyFiltersBtn: document.getElementById("mobileApplyFiltersBtn"),
  mobileSortBtn: document.getElementById("mobileSortBtn"),
  mobileSortOverlay: document.getElementById("mobileSortOverlay"),
  mobileSortSheet: document.getElementById("mobileSortSheet"),
  mobileSortCloseBtn: document.getElementById("mobileSortCloseBtn"),
  mobileSortOptions: document.getElementById("mobileSortOptions"),

  shopSearchForm: document.getElementById("allproducts_search_form"),
  shopSearchInput: document.getElementById("shopSearchInput"),
  shopSearchBtn: document.getElementById("allproducts_search"),
  totalResultCnt: document.getElementById("total_result_cnt"),
  sortDropdown: document.getElementById("sortDropdown"),
  sortSelectedBtn: document.getElementById("sortSelectedBtn"),
  sortSelectedLabel: document.getElementById("sortSelectedLabel"),
  sortArrowIcon: document.getElementById("sortArrowIcon"),
  sortOptionsList: document.getElementById("sortOptionsList"),

  productsGrid: document.getElementById("productsGrid"),
  noDataFound: document.getElementById("noDataFound"),
  loadMoreWrap: document.getElementById("loadMoreWrap"),
  loadMoreBtn: document.getElementById("loadMoreBtn"),

  quickViewBackdrop: document.getElementById("quickViewBackdrop"),
  qvCloseBtn: document.getElementById("qvCloseBtn"),
  qvImage: document.getElementById("qvImage"),
  qvTitle: document.getElementById("qvTitle"),
  qvPrice: document.getElementById("qvPrice"),
  qvOldPrice: document.getElementById("qvOldPrice"),
  qvSizesWrap: document.getElementById("qvSizesWrap"),
  qvSizes: document.getElementById("qvSizes"),
  qvAddToCartBtn: document.getElementById("qvAddToCartBtn"),
  qvWhatsappLink: document.getElementById("qvWhatsappLink"),

  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartCloseBtn: document.getElementById("cartCloseBtn"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartDrawerBody: document.getElementById("cartDrawerBody"),
  cartDrawerFooter: document.getElementById("cartDrawerFooter"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartWhatsappOrderBtn: document.getElementById("cartWhatsappOrderBtn"),

  toastBox: document.getElementById("toastBox"),
  toastText: document.getElementById("toastText")
};

let toastTimer = null;
function showToast(message) {
  els.toastText.textContent = message;
  els.toastBox.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toastBox.hidden = true;
  }, 1800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getWhatsappUrl(product) {
  const productUrl = `${STORE_CONFIG.siteOrigin}/product-detail/${product.slug}`;
  const text = `I am interested in ${product.name} ${productUrl}`;
  return `https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent(text)}`;
}

function renderHeaderCategoryDropdown() {
  const top10 = CATEGORIES.slice(0, 10);
  els.headerCategoryDropdown.innerHTML = top10
    .map(
      (cat) => `
      <div class="category_item" data-slug="${escapeHtml(cat.slug)}">
        <img src="${STORE_CONFIG.cdnCategoryBase}${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" onerror="this.src='${STORE_CONFIG.fallbackCategoryImg}'" />
        <p>${escapeHtml(cat.name)}</p>
      </div>`
    )
    .join("");
}

function renderCategoryChecklist() {
  const query = state.categorySearch.trim().toLowerCase();
  const filtered = CATEGORIES.filter((c) => c.name.toLowerCase().includes(query));
  els.categorySearchClear.hidden = !query;

  if (filtered.length === 0) {
    els.categoryChecklist.innerHTML = `<li style="color:#6c757d;font-size:14px;">No categories found.</li>`;
    return;
  }

  els.categoryChecklist.innerHTML = filtered
    .map((cat) => {
      const checked = state.selectedCategories.includes(cat.slug) ? "checked" : "";
      const inputId = `catCheck_${cat.id}`;
      return `
        <li>
          <div class="form-check">
            <input class="form-check-input filter_category" type="checkbox" id="${inputId}" value="${escapeHtml(cat.slug)}" ${checked} />
            <label class="form-check-label" for="${inputId}">${escapeHtml(cat.name)}</label>
          </div>
        </li>`;
    })
    .join("");
}

function renderSizeChecklist() {
  els.sizeChecklist.innerHTML = ALL_SIZES.map((sz) => {
    const checked = state.selectedSizes.includes(sz) ? "checked" : "";
    const id = `sizeCheck_${sz}`;
    return `
      <li>
        <div class="form-check">
          <input class="form-check-input filter_size" type="checkbox" id="${id}" value="${sz}" ${checked} />
          <label class="form-check-label" for="${id}">${sz}</label>
        </div>
      </li>`;
  }).join("");
}

function renderActiveFilterChips() {
  const chips = [];

  state.selectedCategories.forEach((slug) => {
    const cat = CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      chips.push(`
        <span class="filter_tag">
          ${escapeHtml(cat.name)}
          <i class="la la-times" data-remove-cat="${escapeHtml(slug)}" title="Remove category"></i>
        </span>`);
    }
  });

  state.selectedSizes.forEach((sz) => {
    chips.push(`
      <span class="filter_tag">
        ${escapeHtml(sz)}
        <i class="la la-times" data-remove-size="${escapeHtml(sz)}" title="Remove size"></i>
      </span>`);
  });

  if (state.minPrice > 0 || state.maxPrice < 20000) {
    chips.push(`
      <span class="filter_tag">
        ₹${state.minPrice} - ₹${state.maxPrice}
        <i class="la la-times" data-remove-price="1" title="Reset price"></i>
      </span>`);
  }

  els.activeFilterChips.innerHTML = chips.join("");

  const hasAny =
    state.selectedCategories.length > 0 ||
    state.selectedSizes.length > 0 ||
    state.search !== "" ||
    state.orderby !== "featured" ||
    state.minPrice > 0 ||
    state.maxPrice < 20000 ||
    state.wishlistOnly;
  els.clearAllDesktop.style.display = hasAny ? "block" : "none";

  const activeCount =
    state.selectedCategories.length +
    state.selectedSizes.length +
    (state.minPrice > 0 || state.maxPrice < 20000 ? 1 : 0);
  els.mobileFilterBadge.textContent = String(activeCount);
  els.mobileFilterBadge.hidden = activeCount === 0;
  els.mobileClearFiltersBtn.hidden = activeCount === 0;
  els.mobileApplyFiltersBtn.textContent = activeCount > 0 ? `Apply (${activeCount})` : "Apply";
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    if (state.selectedCategories.length > 0 && !state.selectedCategories.includes(p.categorySlug)) {
      return false;
    }
    if (state.selectedSizes.length > 0) {
      const hasSize = state.selectedSizes.some((sz) => p.sizes.includes(sz));
      if (!hasSize) return false;
    }
    if (p.price < state.minPrice || p.price > state.maxPrice) {
      return false;
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      if (!p.name.toLowerCase().includes(q)) return false;
    }
    if (state.wishlistOnly && !state.wishlist.has(p.id)) {
      return false;
    }
    return true;
  });

  if (state.orderby === "price_high") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.orderby === "price_low") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.orderby === "new") {
    list = [...list].sort((a, b) => b.id - a.id);
  } else {
    list = [...list].sort((a, b) => a.order - b.order);
  }

  return list;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const isDefaultHoodies =
    state.selectedCategories.length === 1 &&
    state.selectedCategories[0] === "hoodies" &&
    state.selectedSizes.length === 0 &&
    state.minPrice === 0 &&
    state.maxPrice === 20000 &&
    state.search.trim() === "" &&
    !state.wishlistOnly;

  els.totalResultCnt.textContent = isDefaultHoodies
    ? String(STORE_CONFIG.totalHoodiesCount)
    : String(filtered.length);

  if (filtered.length === 0) {
    els.productsGrid.innerHTML = "";
    els.noDataFound.hidden = false;
    els.loadMoreWrap.hidden = true;
    return;
  }

  els.noDataFound.hidden = true;
  const visible = filtered.slice(0, state.visibleCount);

  els.productsGrid.innerHTML = visible
    .map((p) => {
      const wishlisted = state.wishlist.has(p.id);
      const heartClass = wishlisted ? "las la-heart" : "lar la-heart";
      const btnClass = wishlisted ? "wishlisted" : "";
      const imgUrl = `${STORE_CONFIG.cdnProductBase}${escapeHtml(p.image)}`;
      const waUrl = getWhatsappUrl(p);
      return `
        <div>
          <article class="product-card theme7-cart-list new_cc" data-product-id="${p.id}">
            <div class="new_product_card_image">
              <div class="abs_image_wrapper">
                <a href="#product-${p.id}" class="product-open-trigger" data-id="${p.id}">
                  <img class="product-img" src="${imgUrl}" alt="${escapeHtml(p.name)}" loading="lazy" />
                </a>
              </div>
              <div class="social-iconn">
                <button type="button" class="wishlist-toggle-btn ${btnClass}" data-wishlist-id="${p.id}" aria-label="Toggle wishlist">
                  <i class="${heartClass}"></i>
                </button>
              </div>
            </div>
            <div class="content-wrap">
              <div class="product-cont">
                <h3 class="line-clamp-1 product-open-trigger" data-id="${p.id}">${escapeHtml(p.name)}</h3>
                <div class="price-row">
                  <p class="price-current product-open-trigger" data-id="${p.id}">₹${p.price}</p>
                  <p class="price-old product-open-trigger" data-id="${p.id}">₹${p.oldPrice}</p>
                </div>
              </div>
              <div>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-inquiry-btn">
                  <i class="lab la-whatsapp"></i>
                  Inquiry on whatsapp
                </a>
              </div>
            </div>
          </article>
        </div>`;
    })
    .join("");

  els.loadMoreWrap.hidden = state.visibleCount >= filtered.length;
}

function updatePriceSliderUI() {
  let minVal = Number(els.priceMinSlider.value);
  let maxVal = Number(els.priceMaxSlider.value);
  if (minVal > maxVal) {
    [minVal, maxVal] = [maxVal, minVal];
  }
  state.minPrice = minVal;
  state.maxPrice = maxVal;

  const minPct = (minVal / 20000) * 100;
  const maxPct = 100 - (maxVal / 20000) * 100;
  els.priceRangeFill.style.left = `${minPct}%`;
  els.priceRangeFill.style.right = `${maxPct}%`;
  els.priceRangeValue.textContent = `₹${minVal.toFixed(2)} to ₹${maxVal.toFixed(2)}`;
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartBadgeCount.textContent = String(count);
  els.cartDrawerCount.textContent = String(count);

  if (state.cart.length === 0) {
    els.cartDrawerBody.innerHTML = `
      <div class="cart-empty">
        <i class="las la-shopping-bag"></i>
        <p>Your shopping bag is empty.</p>
      </div>`;
    els.cartDrawerFooter.hidden = true;
    return;
  }

  let subtotal = 0;
  els.cartDrawerBody.innerHTML = state.cart
    .map((item, idx) => {
      subtotal += item.price * item.qty;
      return `
        <div class="cart-item">
          <img src="${STORE_CONFIG.cdnProductBase}${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
          <div class="cart-item-info">
            <h6>${escapeHtml(item.name)}</h6>
            <div class="cart-item-meta">Size: ${escapeHtml(item.size)} · ₹${item.price}</div>
            <div class="cart-item-actions">
              <div class="cart-qty-ctrl">
                <button type="button" data-cart-dec="${idx}">-</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${idx}">+</button>
              </div>
              <button type="button" class="cart-remove-btn" data-cart-remove="${idx}">Remove</button>
            </div>
          </div>
        </div>`;
    })
    .join("");

  els.cartSubtotal.textContent = `₹${subtotal}`;
  const lines = state.cart.map((i) => `• ${i.name} (Size: ${i.size}, Qty: ${i.qty}) - ₹${i.price * i.qty}`).join("\n");
  const msg = `Hi rt trends, I would like to order:\n${lines}\nTotal: ₹${subtotal}`;
  els.cartWhatsappOrderBtn.href = `https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodeURIComponent(msg)}`;
  els.cartDrawerFooter.hidden = false;
}

function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  state.activeQuickViewProduct = p;
  state.activeQuickViewSize = p.sizes[0] || "Free Size";

  els.qvImage.src = `${STORE_CONFIG.cdnProductBase}${p.image}`;
  els.qvImage.alt = p.name;
  els.qvTitle.textContent = p.name;
  els.qvPrice.textContent = `₹${p.price}`;
  els.qvOldPrice.textContent = `₹${p.oldPrice}`;
  els.qvWhatsappLink.href = getWhatsappUrl(p);

  if (p.sizes.length > 0) {
    els.qvSizesWrap.hidden = false;
    els.qvSizes.innerHTML = p.sizes
      .map(
        (sz, i) => `<button type="button" class="qv-size-pill ${i === 0 ? "active" : ""}" data-qv-size="${sz}">${sz}</button>`
      )
      .join("");
  } else {
    els.qvSizesWrap.hidden = true;
    els.qvSizes.innerHTML = "";
  }

  els.quickViewBackdrop.hidden = false;
}

function clearAllFilters() {
  state.selectedCategories = [];
  state.selectedSizes = [];
  state.search = "";
  state.orderby = "featured";
  state.minPrice = 0;
  state.maxPrice = 20000;
  state.wishlistOnly = false;
  state.visibleCount = STORE_CONFIG.perPage;

  els.shopSearchInput.value = "";
  els.headerSearchInput.value = "";
  els.priceMinSlider.value = "0";
  els.priceMaxSlider.value = "20000";
  els.sortSelectedLabel.textContent = "Featured";
  els.sortOptionsList.querySelectorAll("li").forEach((li) => li.classList.toggle("active", li.dataset.value === "featured"));
  updatePriceSliderUI();
  renderCategoryChecklist();
  renderSizeChecklist();
  renderActiveFilterChips();
  renderProducts();
}

function setSort(value, label) {
  state.orderby = value;
  els.sortSelectedLabel.textContent = label;
  els.sortOptionsList.querySelectorAll("li").forEach((li) => li.classList.toggle("active", li.dataset.value === value));
  els.mobileSortOptions.querySelectorAll("button").forEach((btn) => {
    const selected = btn.dataset.value === value;
    btn.classList.toggle("selected", selected);
    const existingCheck = btn.querySelector(".la-check");
    if (selected && !existingCheck) {
      btn.insertAdjacentHTML("beforeend", ' <i class="la la-check"></i>');
    } else if (!selected && existingCheck) {
      existingCheck.remove();
    }
  });
  renderActiveFilterChips();
  renderProducts();
}

// Event Listeners
window.addEventListener("scroll", () => {
  const topHeader = document.querySelector(".top-header");
  const threshold = topHeader ? topHeader.offsetHeight : 40;
  els.mainHeader.classList.toggle("sticky", window.scrollY > threshold);
});

els.mobileMenuOpen.addEventListener("click", () => {
  els.mainNavMenu.classList.add("active");
  els.menuOverlay.classList.add("active");
});

function closeMobileMenu() {
  els.mainNavMenu.classList.remove("active");
  els.menuOverlay.classList.remove("active");
}
els.mobileMenuClose.addEventListener("click", closeMobileMenu);
els.menuOverlay.addEventListener("click", closeMobileMenu);

els.headerCategoryDropdown.addEventListener("click", (e) => {
  const item = e.target.closest(".category_item");
  if (!item) return;
  state.selectedCategories = [item.dataset.slug];
  state.visibleCount = STORE_CONFIG.perPage;
  renderCategoryChecklist();
  renderActiveFilterChips();
  renderProducts();
  showToast(`Filtered by ${item.querySelector("p").textContent}`);
});

els.headerSearchToggle.addEventListener("click", () => {
  els.headerSearchBox.classList.add("active");
  setTimeout(() => els.headerSearchInput.focus(), 120);
});

els.headerSearchClose.addEventListener("click", () => {
  els.headerSearchBox.classList.remove("active");
  els.headerSearchInput.value = "";
});

function applyHeaderSearch() {
  state.search = els.headerSearchInput.value.trim();
  els.shopSearchInput.value = state.search;
  els.headerSearchBox.classList.remove("active");
  renderActiveFilterChips();
  renderProducts();
}

els.headerSearchSubmit.addEventListener("click", applyHeaderSearch);
els.headerSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    applyHeaderSearch();
  }
});

els.userMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  els.userDropdown.classList.toggle("show");
});

els.userDropdown.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  els.userDropdown.classList.remove("show");
  showToast(li.dataset.toast || "Updated");
});

els.wishlistHeaderBtn.addEventListener("click", () => {
  state.wishlistOnly = !state.wishlistOnly;
  els.wishlistHeaderBtn.querySelector("i").className = state.wishlistOnly ? "las la-heart" : "lar la-heart";
  renderActiveFilterChips();
  renderProducts();
  showToast(state.wishlistOnly ? "Showing wishlisted items" : "Showing all items");
});

els.cartOpenBtn.addEventListener("click", () => {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.hidden = false;
});

function closeCart() {
  els.cartBackdrop.hidden = true;
  els.cartDrawer.hidden = true;
}
els.cartCloseBtn.addEventListener("click", closeCart);
els.cartBackdrop.addEventListener("click", closeCart);

els.cartDrawerBody.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-cart-inc]");
  const dec = e.target.closest("[data-cart-dec]");
  const rem = e.target.closest("[data-cart-remove]");
  if (inc) {
    state.cart[Number(inc.dataset.cartInc)].qty += 1;
  } else if (dec) {
    const idx = Number(dec.dataset.cartDec);
    if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
    else state.cart.splice(idx, 1);
  } else if (rem) {
    state.cart.splice(Number(rem.dataset.cartRemove), 1);
  } else {
    return;
  }
  localStorage.setItem("rt_cart", JSON.stringify(state.cart));
  renderCart();
});

els.categorySearchInput.addEventListener("input", (e) => {
  state.categorySearch = e.target.value;
  renderCategoryChecklist();
});

els.categorySearchClear.addEventListener("click", () => {
  state.categorySearch = "";
  els.categorySearchInput.value = "";
  renderCategoryChecklist();
});

els.categoryChecklist.addEventListener("change", (e) => {
  const cb = e.target.closest(".filter_category");
  if (!cb) return;
  const slug = cb.value;
  if (cb.checked) {
    if (!state.selectedCategories.includes(slug)) state.selectedCategories.push(slug);
  } else {
    state.selectedCategories = state.selectedCategories.filter((s) => s !== slug);
  }
  state.visibleCount = STORE_CONFIG.perPage;
  renderActiveFilterChips();
  renderProducts();
});

els.sizeToggleHeader.addEventListener("click", () => {
  state.sizeExpanded = !state.sizeExpanded;
  els.sizeAccordionBody.hidden = !state.sizeExpanded;
  els.sizeToggleHeader.setAttribute("aria-expanded", String(state.sizeExpanded));
  els.sizeToggleIcon.className = state.sizeExpanded ? "las la-minus-circle" : "las la-plus-circle";
});

els.sizeChecklist.addEventListener("change", (e) => {
  const cb = e.target.closest(".filter_size");
  if (!cb) return;
  const sz = cb.value;
  if (cb.checked) {
    if (!state.selectedSizes.includes(sz)) state.selectedSizes.push(sz);
  } else {
    state.selectedSizes = state.selectedSizes.filter((s) => s !== sz);
  }
  state.visibleCount = STORE_CONFIG.perPage;
  renderActiveFilterChips();
  renderProducts();
});

els.activeFilterChips.addEventListener("click", (e) => {
  const catBtn = e.target.closest("[data-remove-cat]");
  const sizeBtn = e.target.closest("[data-remove-size]");
  const priceBtn = e.target.closest("[data-remove-price]");
  if (catBtn) {
    state.selectedCategories = state.selectedCategories.filter((c) => c !== catBtn.dataset.removeCat);
    renderCategoryChecklist();
  } else if (sizeBtn) {
    state.selectedSizes = state.selectedSizes.filter((s) => s !== sizeBtn.dataset.removeSize);
    renderSizeChecklist();
  } else if (priceBtn) {
    els.priceMinSlider.value = "0";
    els.priceMaxSlider.value = "20000";
    updatePriceSliderUI();
  } else {
    return;
  }
  renderActiveFilterChips();
  renderProducts();
});

els.clearAllDesktop.addEventListener("click", clearAllFilters);
els.mobileClearFiltersBtn.addEventListener("click", () => {
  clearAllFilters();
  els.sideFilter.classList.remove("active_filter");
  els.filterOverlay.classList.remove("active");
});

els.priceMinSlider.addEventListener("input", () => {
  updatePriceSliderUI();
  renderActiveFilterChips();
  renderProducts();
});
els.priceMaxSlider.addEventListener("input", () => {
  updatePriceSliderUI();
  renderActiveFilterChips();
  renderProducts();
});

els.shopSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = els.shopSearchInput.value.trim();
  renderActiveFilterChips();
  renderProducts();
});
els.shopSearchBtn.addEventListener("click", () => {
  state.search = els.shopSearchInput.value.trim();
  renderActiveFilterChips();
  renderProducts();
});
els.shopSearchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderActiveFilterChips();
  renderProducts();
});

els.sortSelectedBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isHidden = els.sortOptionsList.hidden;
  els.sortOptionsList.hidden = !isHidden;
  els.sortArrowIcon.className = isHidden ? "la la-angle-up" : "la la-angle-down";
});

els.sortOptionsList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  setSort(li.dataset.value, li.textContent.trim());
  els.sortOptionsList.hidden = true;
  els.sortArrowIcon.className = "la la-angle-down";
});

document.addEventListener("click", (e) => {
  if (!els.sortDropdown.contains(e.target)) {
    els.sortOptionsList.hidden = true;
    els.sortArrowIcon.className = "la la-angle-down";
  }
  if (!els.userMenuBtn.contains(e.target)) {
    els.userDropdown.classList.remove("show");
  }
});

els.mobileFilterBtn.addEventListener("click", () => {
  els.sideFilter.classList.add("active_filter");
  els.filterOverlay.classList.add("active");
});
function closeMobileFilter() {
  els.sideFilter.classList.remove("active_filter");
  els.filterOverlay.classList.remove("active");
}
els.filterCloseBtn.addEventListener("click", closeMobileFilter);
els.filterOverlay.addEventListener("click", closeMobileFilter);
els.mobileApplyFiltersBtn.addEventListener("click", closeMobileFilter);

els.mobileSortBtn.addEventListener("click", () => {
  els.mobileSortOverlay.hidden = false;
  els.mobileSortSheet.hidden = false;
});
function closeMobileSort() {
  els.mobileSortOverlay.hidden = true;
  els.mobileSortSheet.hidden = true;
}
els.mobileSortCloseBtn.addEventListener("click", closeMobileSort);
els.mobileSortOverlay.addEventListener("click", closeMobileSort);
els.mobileSortOptions.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const labelMap = {
    featured: "Featured",
    price_high: "Price - high to low",
    price_low: "Price - low to high",
    new: "Recently added"
  };
  setSort(btn.dataset.value, labelMap[btn.dataset.value]);
  closeMobileSort();
});

els.productsGrid.addEventListener("click", (e) => {
  const wishBtn = e.target.closest(".wishlist-toggle-btn");
  if (wishBtn) {
    e.preventDefault();
    const id = Number(wishBtn.dataset.wishlistId);
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      showToast("Removed from wishlist");
    } else {
      state.wishlist.add(id);
      showToast("Added to wishlist");
    }
    localStorage.setItem("rt_wishlist", JSON.stringify([...state.wishlist]));
    renderProducts();
    return;
  }

  const trigger = e.target.closest(".product-open-trigger");
  if (trigger) {
    e.preventDefault();
    openQuickView(Number(trigger.dataset.id));
  }
});

els.loadMoreBtn.addEventListener("click", () => {
  state.visibleCount += STORE_CONFIG.perPage;
  renderProducts();
});

els.qvCloseBtn.addEventListener("click", () => {
  els.quickViewBackdrop.hidden = true;
});
els.quickViewBackdrop.addEventListener("click", (e) => {
  if (e.target === els.quickViewBackdrop) els.quickViewBackdrop.hidden = true;
});

els.qvSizes.addEventListener("click", (e) => {
  const pill = e.target.closest(".qv-size-pill");
  if (!pill) return;
  state.activeQuickViewSize = pill.dataset.qvSize;
  els.qvSizes.querySelectorAll(".qv-size-pill").forEach((el) => el.classList.toggle("active", el === pill));
});

els.qvAddToCartBtn.addEventListener("click", () => {
  const p = state.activeQuickViewProduct;
  if (!p) return;
  const sz = state.activeQuickViewSize || "M";
  const existing = state.cart.find((item) => item.id === p.id && item.size === sz);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: p.id,
      name: p.name,
      image: p.image,
      price: p.price,
      size: sz,
      qty: 1
    });
  }
  localStorage.setItem("rt_cart", JSON.stringify(state.cart));
  renderCart();
  els.quickViewBackdrop.hidden = true;
  els.cartBackdrop.hidden = false;
  els.cartDrawer.hidden = false;
  showToast("Added to bag");
});

// Initial Render
renderHeaderCategoryDropdown();
renderCategoryChecklist();
renderSizeChecklist();
updatePriceSliderUI();
renderActiveFilterChips();
renderProducts();
renderCart();
