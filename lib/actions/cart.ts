"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

// 1. Pobieranie koszyka z produktami
export async function getCartWithItems(userId: string) {
  return await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: {
          product: {
            include: {
              category: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

// 2. Obliczanie sumy koszyka
export async function getCartTotal(userId: string) {
  const cart = await getCartWithItems(userId);
  if (!cart) return 0;

  return cart.items.reduce((total, item) => {
    return total + (Number(item.product.price) * item.amount);
  }, 0);
}

// 3. Pobieranie wszystkich użytkowników z koszykami
export async function getAllUsersWithCarts() {
  return await prisma.user.findMany({
    include: {
      cart: {
        include: {
          items: true
        }
      }
    }
  });
}

// 4. Transfer koszyka między użytkownikami
export async function transferCart(fromUserId: string, toUserId: string) {
  if (fromUserId === toUserId) {
    throw new Error("Nie można przenieść koszyka do tego samego użytkownika.");
  }

  const sourceCart = await prisma.cart.findUnique({
    where: { userId: fromUserId },
    include: { items: true },
  });

  if (!sourceCart || sourceCart.items.length === 0) {
    return { success: false, message: "Koszyk źródłowy jest pusty." };
  }

  // Upewnij się, że koszyk docelowy istnieje
  let targetCart = await prisma.cart.findUnique({
    where: { userId: toUserId },
  });

  if (!targetCart) {
    targetCart = await prisma.cart.create({
      data: { userId: toUserId },
    });
  }

  // Przenoszenie elementów (z obsługą konfliktów)
  for (const item of sourceCart.items) {
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: targetCart.id,
          productId: item.productId,
        },
      },
    });

    if (existingItem) {
      // Jeśli produkt już jest w docelowym koszyku, zwiększ ilość
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { amount: existingItem.amount + item.amount },
      });
      // Usuń ze źródłowego
      await prisma.cartItem.delete({ where: { id: item.id } });
    } else {
      // Jeśli produktu nie ma, przenieś (zmień cartId)
      await prisma.cartItem.update({
        where: { id: item.id },
        data: { cartId: targetCart.id },
      });
    }
  }

  revalidatePath("/basket");
  return { success: true };
}

// 5. Dodawanie produktu do koszyka
export async function addToCart(productId: number) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { success: false, message: "Musisz być zalogowany, aby dodać do koszyka." };
  }

  try {
    // Znajdź lub stwórz koszyk dla użytkownika
    let cart = await prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
      });
    }

    // Sprawdź, czy produkt już jest w koszyku
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: productId,
        },
      },
    });

    if (existingItem) {
      // Jeśli jest - zwiększ ilość
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { amount: existingItem.amount + 1 },
      });
    } else {
      // Jeśli nie ma - dodaj nowy
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: productId,
          amount: 1,
        },
      });
    }

    revalidatePath("/basket");
    revalidatePath("/product-list");
    
    return { success: true, message: "Dodano do koszyka" };
  } catch (error) {
    console.error("Błąd dodawania do koszyka:", error);
    return { success: false, message: "Wystąpił błąd podczas dodawania." };
  }
}

// 6. Usuwanie przedmiotu z koszyka
export async function removeItemFromCart(cartItemId: number) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error("Musisz być zalogowany.");
  }

  try {
    // Sprawdzamy, czy ten przedmiot należy do koszyka zalogowanego użytkownika
    const item = await prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: { cart: true },
    });

    if (!item || item.cart.userId !== userId) {
      throw new Error("Nie znaleziono przedmiotu lub brak uprawnień.");
    }

    // Usuwamy przedmiot
    await prisma.cartItem.delete({
      where: { id: cartItemId },
    });

    revalidatePath("/basket");
    return { success: true };
  } catch (error) {
    console.error("Błąd usuwania z koszyka:", error);
    return { success: false, message: "Nie udało się usunąć przedmiotu." };
  }
}