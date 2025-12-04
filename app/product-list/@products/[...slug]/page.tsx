// app/product-list/@products/[...slug]/page.tsx
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductList from "@/components/ProductList";
import AddToCartButton from "@/components/AddToCartButton";

// Funkcja naprawiająca ścieżki
function getImageUrl(path: string | null) {
  if (!path) return '/placeholder.png';
  if (path.startsWith('public/')) return path.replace('public/', '/');
  if (!path.startsWith('/') && !path.startsWith('http')) return `/${path}`;
  return path;
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;

  // --- SCENARIUSZ 1: Wyświetlanie Kategorii (/product-list/kategoria) ---
  if (slug.length === 1) {
    const categoryName = slug[0];

    // Pobierz produkty tylko z tej kategorii
    const products = await prisma.product.findMany({
      where: {
        category: {
          name: categoryName
        }
      },
      include: { category: true },
      orderBy: { name: 'asc' }
    });

    if (products.length === 0) {
      // Opcjonalnie: obsługa braku kategorii, ale pusta lista też jest ok
      // return notFound(); 
    }

    const formattedProducts = products.map((p) => ({
      id: p.id,
      name: p.name,
      price: Number(p.price),
      amount: p.amount,
      image: p.image,
      type: p.category.name,
      createdAt: p.createdAt,
    }));

    // Reużywamy komponentu listy, przekazując przefiltrowane produkty
    return (
      <div>
         <h2 className="text-2xl font-bold mb-4 px-4 text-slate-700">
            Kategoria: <span className="text-slate-900">{categoryName}</span>
         </h2>
         <ProductList initialProducts={formattedProducts} />
      </div>
    );
  }

  // --- SCENARIUSZ 2: Szczegóły Produktu (/product-list/kategoria/id) ---
  if (slug.length === 2) {
    const id = parseInt(slug[1]);
    
    if (isNaN(id)) {
      return notFound();
    }

    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!product) {
      return notFound();
    }

    // Renderujemy widok szczegółów (Server Side)
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg max-w-5xl mx-auto mt-4">
        {/* Przycisk powrotu */}
        <Link 
            href={`/product-list/${slug[0]}`} 
            className="inline-block mb-6 text-sm text-slate-500 hover:text-blue-600 transition-colors"
        >
            ← Wróć do kategorii {slug[0]}
        </Link>

        <div className="flex flex-col md:flex-row gap-8">
            {/* Zdjęcie */}
            <div className="flex-1 relative aspect-square bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <Image
                    src={getImageUrl(product.image)}
                    alt={product.name}
                    fill
                    className="object-contain p-8"
                    priority
                />
            </div>

            {/* Dane i Akcje */}
            <div className="flex-1 flex flex-col justify-center">
                <div className="mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        {product.category.name}
                    </span>
                </div>
                
                <h1 className="text-3xl font-bold text-slate-900 mb-4">{product.name}</h1>
                
                <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                    {product.description || "Brak opisu."}
                </p>

                <div className="border-t border-slate-100 pt-6 mt-auto">
                    <div className="flex items-end justify-between mb-6">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Cena</p>
                            <p className="text-4xl font-bold text-blue-600">
                                {Number(product.price).toFixed(2)} <span className="text-lg text-slate-400 font-normal">PLN</span>
                            </p>
                        </div>
                        <div className="text-right">
                             <p className={`font-medium ${product.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {product.amount > 0 ? 'Dostępny' : 'Wyprzedany'}
                            </p>
                            <p className="text-xs text-slate-400">Stan: {product.amount} szt.</p>
                        </div>
                    </div>

                    {/* PRZYCISK DODAWANIA DO KOSZYKA */}
                    <div className="h-14">
                        {product.amount > 0 ? (
                            <AddToCartButton productId={product.id} />
                        ) : (
                            <button disabled className="w-full h-full bg-gray-200 text-gray-500 rounded-lg font-bold cursor-not-allowed">
                                Produkt niedostępny
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // Jeśli slug ma inną długość (np. 3), zwracamy 404
  return notFound();
}