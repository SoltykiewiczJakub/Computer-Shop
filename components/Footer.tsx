export default function Footer() {
    return (
        <footer className="bg-slate-50 text-slate-500 py-6 text-center mt-auto border-t border-slate-200">
            <div className="container mx-auto px-4">
                <p className="text-sm">
                    Autor: <span className="font-medium text-slate-700">Jakub Sołtykiewicz</span>  {new Date().getFullYear()}
                </p>
                <p className="mt-1 text-sm">
                    <a href="https://pk.edu.pl" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">
                        Politechnika Krakowska
                    </a>
                </p>
            </div>
        </footer>
    );
}
