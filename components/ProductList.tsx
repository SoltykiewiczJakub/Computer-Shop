'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import AddToCartButton from './AddToCartButton';

type ProductFromDB = {
  id: number;
  name: string;
  price: number;
  amount: number;
  image: string | null;
  type: string;
  createdAt: Date;
};

export default function ProductList({ initialProducts }: { initialProducts: ProductFromDB[] }) {
  const [sortType, setSortType] = useState<'alphabetical' | 'newest'>('alphabetical');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [searchId, setSearchId] = useState('');
  const router = useRouter();

  const categories = useMemo(() => {
    return [...new Set(initialProducts.map(p => p.type))];
  }, [initialProducts]);

  const handleCategoryChange = (newCategory: string) => {
    if (newCategory) router.push(`/product-list/${newCategory}`);
    else router.push('/product-list');
  };

  // Funkcja naprawiająca ścieżkę do zdjęcia
  const getImageUrl = (path: string | null) => {
    if (!path) return '/placeholder.png'; // Domyślny obrazek jeśli brak
    
    // Jeśli ścieżka zaczyna się od "public/", usuwamy ten prefiks
    // np. "public/images/products/disk.jpg" -> "/images/products/disk.jpg"
    if (path.startsWith('public/')) {
      return path.replace('public/', '/');
    }
    
    // Zabezpieczenie: jeśli ścieżka nie zaczyna się od /, dodajemy go
    if (!path.startsWith('/') && !path.startsWith('http')) {
        return `/${path}`;
    }
    
    return path;
  };

  const displayedProducts = useMemo(() => {
    let filtered = [...initialProducts];

    if (showOnlyAvailable) filtered = filtered.filter(p => p.amount > 0);
    if (searchId) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchId.toLowerCase()));

    if (sortType === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [initialProducts, sortType, showOnlyAvailable, searchId]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-3xl font-bold mb-2 text-slate-800">Wszystkie produkty</h2>
      
      <div className="my-6 p-4 bg-slate-50 rounded-lg border border-slate-200 flex flex-col lg:flex-row gap-4 items-center">
        <label className="text-sm font-medium text-slate-700">
          Kategoria:
          <select
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="ml-2 p-2 border rounded-md"
          >
            <option value="">Wszystkie</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Sortowanie:
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value as any)}
            className="ml-2 p-2 border rounded-md"
          >
            <option value="alphabetical">A-Z</option>
            <option value="newest">Najnowsze</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
          <input type="checkbox" checked={showOnlyAvailable} onChange={e => setShowOnlyAvailable(e.target.checked)} />
          Tylko dostępne
        </label>

        <input 
            type="text" 
            placeholder="Szukaj nazwy..." 
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="p-2 border rounded-md ml-auto"
        />
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayedProducts.map((product) => (
          <div key={product.id} className="border border-slate-200 rounded-xl p-4 flex flex-col hover:shadow-lg transition-shadow">
            <div className="relative h-40 w-full mb-4 bg-slate-100 rounded-md overflow-hidden">
               {/* UŻYCIE FUNKCJI NAPRAWIAJĄCEJ ŚCIEŻKĘ */}
               <Image
                 src={getImageUrl(product.image)}
                 alt={product.name}
                 fill
                 className="object-contain p-2 hover:scale-110 transition-transform"
               />
            </div>
            
            <h3 className="font-bold text-lg mb-2">
                <Link href={`/product-list/details/${product.id}`} className="hover:text-blue-600">
                    {product.name}
                </Link>
            </h3>
            
            <div className="mt-auto pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-blue-600 text-xl">{product.price.toFixed(2)} PLN</span>
                    <span className="text-sm text-gray-500">Dostępne: {product.amount}</span>
                </div>
                
                <AddToCartButton productId={product.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}