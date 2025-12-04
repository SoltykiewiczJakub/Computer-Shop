import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Nie znaleziono strony o sklepie</h1>
      <p>Strona o sklepie, której szukasz, nie istnieje.</p>
      <p>Sprawdź adres URL lub <Link href="/about">wróć do strony o sklepie</Link></p>
    </main>
  );
}

