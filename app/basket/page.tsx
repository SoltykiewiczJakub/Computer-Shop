// app/basket/page.tsx
import { auth } from "@/lib/auth";
import { getCartWithItems, getCartTotal, getAllUsersWithCarts, transferCart } from "@/lib/actions/cart";
import { SignIn } from "@/components/auth-components";
import Image from "next/image";
import { redirect } from "next/navigation";
import RemoveFromCartButton from "@/components/RemoveFromCartButton";

// Funkcja pomocnicza do naprawiania ścieżek obrazków
function getImageUrl(path: string | null) {
  if (!path) return '/placeholder.png';
  
  // Zamień 'public/images/...' na '/images/...'
  if (path.startsWith('public/')) {
    return path.replace('public/', '/');
  }
  
  // Upewnij się, że ścieżka zaczyna się od /
  if (!path.startsWith('/') && !path.startsWith('http')) {
      return `/${path}`;
  }
  
  return path;
}

export default async function Basket() {
  const session = await auth();
  const userId = session?.user?.id;
  const userEmail = session?.user?.email;

  const cart = userId ? await getCartWithItems(userId) : null;
  const total = userId ? await getCartTotal(userId) : 0;
  
  // Pobieramy użytkowników do formularza transferu (tylko jeśli user zalogowany)
  const users = userId ? await getAllUsersWithCarts() : [];

  async function handleTransfer(formData: FormData) {
    "use server";
    const fromUser = formData.get("fromUser") as string;
    const toUser = formData.get("toUser") as string;
    if (fromUser && toUser) {
        await transferCart(fromUser, toUser);
        redirect("/basket");
    }
  }

  return (
    <div id="page" className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Twój Koszyk</h1>

      {/* Sekcja Statusu Logowania */}
      <div className="mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
        {userId ? (
            <div className="flex justify-between items-center">
                <p>Zalogowany jako: <strong>{userEmail}</strong></p>
            </div>
        ) : (
            <div className="text-center">
                <p className="mb-4">Zaloguj się, aby zobaczyć swój koszyk.</p>
                <SignIn className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" />
            </div>
        )}
      </div>

      {/* Wyświetlanie Koszyka */}
      {!userId ? (
        <div className="text-center py-12">Proszę się zalogować.</div>
      ) : !cart || cart.items.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-16 text-center">
          <span className="text-4xl block mb-4">🛒</span>
          <h2 className="text-2xl font-semibold mb-2">Twój koszyk jest pusty</h2>
          <a href="/product-list" className="text-blue-600 hover:underline">Wróć do zakupów</a>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
  {cart.items.map((item) => (
    <div key={item.id} className="flex gap-4 bg-white p-4 rounded-lg border shadow-sm">
      <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
        <Image 
          src={getImageUrl(item.product.image)} 
          alt={item.product.name} 
          fill
          className="object-contain p-2"
        />
      </div>
      <div className="flex-grow flex flex-col justify-between">
        <div>
            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg">{item.product.name}</h3>
                
                {/* TUTAJ WSTAWIAMY PRZYCISK USUWANIA */}
                <RemoveFromCartButton itemId={item.id} />
                
            </div>
            <p className="text-sm text-gray-500">{item.product.category.name}</p>
        </div>
        
        <div className="mt-2 flex justify-between items-center">
          <span className="text-gray-600">Ilość: {item.amount}</span>
          <span className="font-bold text-lg">{Number(item.product.price).toFixed(2)} PLN</span>
        </div>
      </div>
    </div>
  ))}
</div>

          {/* Podsumowanie */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-lg border shadow-sm sticky top-24">
              <h3 className="text-xl font-bold mb-4">Podsumowanie</h3>
              <div className="flex justify-between text-lg font-semibold mb-6">
                <span>Razem:</span>
                <span>{total.toFixed(2)} PLN</span>
              </div>
              <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold">
                Przejdź do kasy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sekcja Transferu Koszyka (Widoczna tylko dla zalogowanych) */}
      {userId && (
        <div className="mt-16 pt-8 border-t border-slate-200">
          <h2 className="text-2xl font-bold mb-6">Panel Administratora: Transfer Koszyka</h2>
          <form action={handleTransfer} className="bg-gray-50 p-6 rounded-lg border space-y-4 max-w-2xl">
              <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="block text-sm font-medium mb-1">Z konta (Source)</label>
                      <select name="fromUser" className="w-full p-2 border rounded">
                          {users.map(u => (
                              <option key={u.id} value={u.id}>
                                  {u.email || u.name || u.id} ({u.cart?.items.length || 0} items)
                              </option>
                          ))}
                      </select>
                  </div>
                  <div>
                      <label className="block text-sm font-medium mb-1">Na konto (Target)</label>
                      <select name="toUser" className="w-full p-2 border rounded">
                          {users.map(u => (
                              <option key={u.id} value={u.id}>
                                  {u.email || u.name || u.id} ({u.cart?.items.length || 0} items)
                              </option>
                          ))}
                      </select>
                  </div>
              </div>
              <button type="submit" className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-700">
                  Przenieś produkty
              </button>
          </form>
        </div>
      )}
    </div>
  );
}