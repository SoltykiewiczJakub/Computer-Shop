import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Nie znaleziono strony historii zakupów</h1>
      <p>Strona historii zakupów, której szukasz, nie istnieje.</p>
      <p>Sprawdź adres URL lub <Link href="/order-history">wróć do historii zakupów</Link></p>
    </main>
  );
}

