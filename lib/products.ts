import productsData from '../data/products.json';

export interface Product {
  id: number;
  code: string;
  name: string;
  type: 'processor' | 'graphics card' | 'RAM' | 'disk';
  price: number;
  amount: number;
  description: string;
  date: string;
  image: string;
}

const products: Product[] = productsData as Product[];

export function getAllProductsAlphabetically(): Product[] {
  return [...products].sort((a, b) => a.name.localeCompare(b.name));
}

export function getAllNewestProducts(): Product[] {
  return [...products].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllProductsInStock(): Product[] {
  return products.filter(product => product.amount > 0);
}

export function getAllProductsOutOfStock(): Product[] {
  return products.filter(product => product.amount === 0);
}

export function getAllProductsByCategory(category: Product['type']): Product[] {
  return products.filter(product => product.type === category);
}

export function getProductById(id: number): Product | undefined {
  return products.find(product => product.id === id);
}

