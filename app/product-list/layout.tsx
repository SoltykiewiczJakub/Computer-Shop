import React from 'react';

export default function ProductListLayout({
  children,
  products,
  discounts,
  modal
}: {
  children: React.ReactNode;
  products: React.ReactNode;
  discounts: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div className="container mx-auto p-4 min-h-screen">
      {modal}
      <div className="flex flex-col gap-8">
        {/* Sekcja Promocji (Zadanie 10.3) */}
        <section className="w-full">
          {discounts}
        </section>
        
        {/* Główna sekcja produktów (Catch-all) */}
        <section className="w-full">
          {products}
        </section>
        
        {/* Slot domyślny (często nieużywany przy pełnym parallel routing) */}
        {children}
      </div>
    </div>
  );
}