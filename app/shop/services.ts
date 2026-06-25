export interface Product {
  id: number;
  name: string;
  price: number;
  image:string;
  description: string;
  category?: string;
}

const products: Product[] = [
  { id: 1, name: 'Product 1', price: 29.99, image: '/products/1.png', description: 'Description for product 1', category: 'دفتر و کاغذ' },
  { id: 2, name: 'Product 2', price: 49.99, image: '/products/1.png', description: 'Description for product 2', category: 'خودکار و نوک‌نویس' },
  { id: 3, name: 'Product 3', price: 39.99, image: '/products/1.png', description: 'Description for product 3', category: 'لوازم جانبی' },
];

export function getProducts(): Product[] {
  return products;
}

export function getCategories(): string[] {
  return Array.from(
    new Set(products.map(product => product.category).filter((category): category is string => !!category))
  );
}

export function filterProducts(
  searchText?: string,
  categories?: string[],
  minPrice?: number,
  maxPrice?: number
): Product[] {
  return products.filter(product => {
    if (searchText && !product.name.toLowerCase().includes(searchText.toLowerCase())) {
      return false;
    }
    if (categories && categories.length > 0 && !categories.includes(product.category || '')) {
      return false;
    }
    if (minPrice !== undefined && product.price < minPrice) {
      return false;
    }
    if (maxPrice !== undefined && product.price > maxPrice) {
      return false;
    }
    return true;
  });
}
