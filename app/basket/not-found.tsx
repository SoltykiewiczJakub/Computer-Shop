import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Nie znaleziono strony koszyka</h1>
      <p>Strona koszyka, której szukasz, nie istnieje.</p>
      <p>Sprawdź adres URL lub <Link href="/basket">wróć do koszyka</Link></p>
    </main>
  );
}

