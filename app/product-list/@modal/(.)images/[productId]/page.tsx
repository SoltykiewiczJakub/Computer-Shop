'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getProductById, Product } from '@/lib/products';

export default function InterceptedImageModal({ params }: { params: Promise<{ productId: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | undefined>(undefined);

  useEffect(() => {
      const id = parseInt(resolvedParams.productId);
      const p = getProductById(id);
      setProduct(p);
  }, [resolvedParams.productId]);

  if (!product) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={() => router.back()}
    >
      <div 
        className="relative bg-white p-2 rounded-xl max-w-4xl w-full h-[80vh] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()} 
      >
        <button 
            onClick={() => router.back()}
            className="absolute top-4 right-4 z-10 bg-slate-200 hover:bg-slate-300 rounded-full w-10 h-10 flex items-center justify-center font-bold text-slate-700 transition-colors"
        >
            ✕
        </button>
        <div className="relative w-full h-full">
             <Image
                src={product.image ? (product.image.startsWith('public/') ? product.image.replace('public/', '/') : (product.image.startsWith('/') ? product.image : `/${product.image}`)) : '/placeholder.png'}
                alt={product.name}
                fill
                className="object-contain"
              />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-4 text-center">
            <h3 className="text-xl font-bold text-slate-800">{product.name}</h3>
        </div>
      </div>
    </div>
  );
}