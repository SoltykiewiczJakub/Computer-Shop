import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-grow flex flex-col items-center justify-center text-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-12 shadow-lg">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-slate-800 mb-2">Nie znaleziono strony</h2>
        <p className="text-slate-500 mb-8">Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-colors shadow-lg shadow-blue-500/30">
          Wróć na stronę główną
        </Link>
      </div>
    </main>
  );
}
