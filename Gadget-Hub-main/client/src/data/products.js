export const demoProducts = [
  {
    _id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'Mobile',
    price: 165000,
    stock: 18,
    specs: {
      ram: '8GB',
      storage: '256GB',
      processor: 'A17 Pro',
      battery: '3274 mAh',
    },
    rating: 4.8,
    description: 'A premium titanium smartphone with a powerful processor, excellent cameras, and a smooth everyday experience.',
    images: ['/products/mobile.svg'],
  },
  {
    _id: 'samsung-galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Mobile',
    price: 185000,
    stock: 22,
    specs: {
      ram: '12GB',
      storage: '512GB',
      processor: 'Snapdragon 8 Gen 3',
      battery: '5000 mAh',
    },
    rating: 4.7,
    description: 'A large flagship phone with an integrated S Pen, advanced cameras, and strong performance.',
    images: ['/products/mobile.svg'],
  },
  {
    _id: 'google-pixel-9-pro',
    name: 'Google Pixel 9 Pro',
    brand: 'Google',
    category: 'Mobile',
    price: 132000,
    stock: 14,
    specs: {
      ram: '16GB',
      storage: '256GB',
      processor: 'Google Tensor G4',
      battery: '4700 mAh',
    },
    rating: 4.6,
    description: 'A clean Android flagship focused on computational photography, helpful software, and long-term updates.',
    images: ['/products/mobile.svg'],
  },
  {
    _id: 'oneplus-12',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'Mobile',
    price: 105000,
    stock: 26,
    specs: {
      ram: '16GB',
      storage: '512GB',
      processor: 'Snapdragon 8 Gen 3',
      battery: '5400 mAh',
    },
    rating: 4.5,
    description: 'A fast flagship with a bright display, rapid charging, and excellent value for its performance.',
    images: ['/products/mobile.svg'],
  },
  {
    _id: 'macbook-air-m3',
    name: 'MacBook Air M3',
    brand: 'Apple',
    category: 'Laptop',
    price: 175000,
    stock: 15,
    specs: {
      ram: '16GB',
      storage: '512GB',
      processor: 'Apple M3',
      battery: 'Up to 18 hours',
    },
    rating: 4.9,
    description: 'A thin and quiet laptop with strong battery life and enough performance for study, work, and creative tasks.',
    images: ['/products/laptop.svg'],
  },
  {
    _id: 'dell-xps-14',
    name: 'Dell XPS 14',
    brand: 'Dell',
    category: 'Laptop',
    price: 245000,
    stock: 10,
    specs: {
      ram: '32GB',
      storage: '1TB',
      processor: 'Intel Core Ultra 7',
      battery: 'Up to 15 hours',
    },
    rating: 4.6,
    description: 'A premium Windows laptop with a sharp display, compact design, and capable performance for professional work.',
    images: ['/products/laptop.svg'],
  },
  {
    _id: 'hp-spectre-x360',
    name: 'HP Spectre x360',
    brand: 'HP',
    category: 'Laptop',
    price: 215000,
    stock: 12,
    specs: {
      ram: '16GB',
      storage: '1TB',
      processor: 'Intel Core Ultra 7',
      battery: 'Up to 16 hours',
    },
    rating: 4.6,
    description: 'A flexible 2-in-1 laptop with a touchscreen, refined design, and solid all-day performance.',
    images: ['/products/laptop.svg'],
  },
  {
    _id: 'lenovo-legion-5',
    name: 'Lenovo Legion 5',
    brand: 'Lenovo',
    category: 'Laptop',
    price: 190000,
    stock: 9,
    specs: {
      ram: '16GB',
      storage: '1TB',
      processor: 'AMD Ryzen 7',
      battery: '80 Wh',
    },
    rating: 4.5,
    description: 'A gaming laptop with strong cooling, responsive performance, and a high-refresh display.',
    images: ['/products/laptop.svg'],
  },
  {
    _id: 'airpods-pro-2',
    name: 'AirPods Pro (2nd Generation)',
    brand: 'Apple',
    category: 'Accessories',
    price: 32000,
    stock: 35,
    specs: {
      processor: 'Apple H2',
      battery: 'Up to 30 hours with case',
      connectivity: 'Bluetooth 5.3',
      feature: 'Active Noise Cancellation',
    },
    rating: 4.8,
    description: 'Compact wireless earbuds with effective noise cancellation, clear sound, and seamless Apple device pairing.',
    images: ['/products/accessories.svg'],
  },
  {
    _id: 'galaxy-watch-7',
    name: 'Samsung Galaxy Watch 7',
    brand: 'Samsung',
    category: 'Accessories',
    price: 38000,
    stock: 28,
    specs: {
      storage: '32GB',
      processor: 'Exynos W1000',
      battery: 'Up to 40 hours',
      connectivity: 'Bluetooth and Wi-Fi',
    },
    rating: 4.5,
    description: 'A modern smartwatch with fitness tracking, health insights, notifications, and a bright circular display.',
    images: ['/products/accessories.svg'],
  },
  {
    _id: 'logitech-mx-master-3s',
    name: 'Logitech MX Master 3S',
    brand: 'Logitech',
    category: 'Accessories',
    price: 14500,
    stock: 40,
    specs: {
      sensor: '8000 DPI',
      battery: 'Up to 70 days',
      connectivity: 'Bluetooth and Logi Bolt',
      compatibility: 'Windows and macOS',
    },
    rating: 4.7,
    description: 'A quiet productivity mouse with precise tracking, ergonomic controls, and multi-device support.',
    images: ['/products/accessories.svg'],
  },
  {
    _id: 'anker-737-power-bank',
    name: 'Anker 737 Power Bank',
    brand: 'Anker',
    category: 'Accessories',
    price: 17500,
    stock: 31,
    specs: {
      capacity: '24000 mAh',
      output: '140W USB-C',
      ports: '2 USB-C and 1 USB-A',
      display: 'Smart digital display',
    },
    rating: 4.6,
    description: 'A high-capacity portable charger designed for phones, tablets, and compatible USB-C laptops.',
    images: ['/products/accessories.svg'],
  },
];

const normalize = (value) => String(value || '').trim().toLowerCase();

export function filterProducts(params = {}) {
  const brand = normalize(params.brand);
  const category = normalize(params.category);
  const ram = normalize(params.ram);
  const storage = normalize(params.storage);
  const processor = normalize(params.processor);
  const minPrice = Number(params.priceMin);
  const maxPrice = Number(params.priceMax);
  const minRating = Number(params.rating);

  return demoProducts.filter((product) => {
    if (brand && normalize(product.brand) !== brand) return false;
    if (category && normalize(product.category) !== category) return false;
    if (ram && normalize(product.specs?.ram) !== ram) return false;
    if (storage && normalize(product.specs?.storage) !== storage) return false;
    if (processor && !normalize(product.specs?.processor).includes(processor)) return false;
    if (Number.isFinite(minPrice) && minPrice > 0 && product.price < minPrice) return false;
    if (Number.isFinite(maxPrice) && maxPrice > 0 && product.price > maxPrice) return false;
    if (Number.isFinite(minRating) && minRating > 0 && product.rating < minRating) return false;
    return true;
  });
}

export function findProductById(id) {
  return demoProducts.find((product) => product._id === String(id));
}
