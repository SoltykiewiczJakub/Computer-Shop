// app/product-list/@products/page.tsx
import { prisma } from "@/lib/prisma";
import ProductList from "@/components/ProductList";

export const dynamic = 'force-dynamic'; // Zapewnia, że dane są zawsze świeże

export default async function AllProductsPage() {
  // 1. Pobieramy produkty z bazy wraz z kategorią
  const products = await prisma.product.findMany({
    include: {
      category: true,
    },
    orderBy: {
        name: 'asc'
    }
  });

  // 2. Formatujemy dane (Prisma zwraca Decimal, którego Client Component nie lubi,
  //    więc zamieniamy cenę na number, a kategorię spłaszczamy do stringa)
  const formattedProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    price: Number(p.price), // Konwersja Decimal -> number
    amount: p.amount,
    image: p.image,
    createdAt: p.createdAt,
    type: p.category.name, // Mapujemy nazwę kategorii na pole 'type'
  }));

  // 3. Renderujemy komponent kliencki z danymi
  return <ProductList initialProducts={formattedProducts} />;
}