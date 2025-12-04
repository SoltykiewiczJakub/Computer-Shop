import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Nie znaleziono strony produktów</h1>
      <p>Strona produktów, której szukasz, nie istnieje.</p>
      <p>Sprawdź adres URL lub <Link href="/product-list">wróć do listy produktów</Link></p>
    </main>
  );
}

