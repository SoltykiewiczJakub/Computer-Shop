'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getAllProductsInStock, Product } from '../../../lib/products';

export default function DiscountsPage() {
  const [discountedProducts, setDiscountedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const products = getAllProductsInStock();
    // Proste losowanie 3 produktów
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setDiscountedProducts(shuffled.slice(0, 3));
  }, []);

  if (discountedProducts.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        🔥 Gorące Promocje <span className="text-sm font-normal text-slate-500 ml-2">(-10%)</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {discountedProducts.map((product) => {
          const originalPrice = product.price;
          const newPrice = originalPrice * 0.9;

          return (
            <div key={product.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4 transition-transform hover:scale-105">
              <div className="relative w-24 h-24 flex-shrink-0">
                 <Image
                    src={product.image ? (product.image.startsWith('public/') ? product.image.replace('public/', '/') : (product.image.startsWith('/') ? product.image : `/${product.image}`)) : '/placeholder.png'}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2">
                  <Link href={`/product-list/${product.type}/${product.id}`} className="hover:underline">
                    {product.name}
                  </Link>
                </h3>
                <div className="flex flex-col">
                  <span className="text-xs text-red-400 line-through decoration-red-400">
                    {originalPrice.toFixed(2)} PLN
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    {newPrice.toFixed(2)} PLN
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}