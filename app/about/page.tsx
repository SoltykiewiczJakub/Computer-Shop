export default function About() {
  return (
    <div id="page">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">O sklepie</h1>
        <div className="bg-white border border-slate-200 rounded-xl p-8 md:p-12 shadow-sm prose prose-slate max-w-none">
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              Jesteśmy profesjonalnym sklepem komputerowym oferującym szeroki wybór produktów dla entuzjastów technologii, graczy i profesjonalistów.
            </p>
            <p>
              Nasza oferta obejmuje:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li>Najnowsze procesory</li>
              <li>Wydajne karty graficzne</li>
              <li>Szybkie pamięci RAM</li>
              <li>Niezawodne dyski SSD i HDD</li>
            </ul>
            <p>
              Stawiamy na jakość, fachowe doradztwo i zadowolenie klienta. Dziękujemy, że jesteś z nami!
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
