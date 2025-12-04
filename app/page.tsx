import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
	return (
		<div id="page" className="bg-white">
			<main className="container mx-auto px-4 py-20 md:py-32 flex flex-col items-center justify-center text-center">
				<div className="max-w-4xl mx-auto">
					<div className="mb-12 relative">
						<div className="absolute inset-0 bg-blue-400/30 blur-[120px] rounded-full"></div>
						<Image
							className="relative z-10 mx-auto"
							src="/politechnika-krakowska-logo.svg"
							alt="Logo Politechniki Krakowskiej"
							width={160}
							height={160}
							priority
						/>
					</div>

					<div className="space-y-6">
						<h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-slate-900 leading-tight">
							Witaj w <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">TechSklepie</span>
						</h1>

						<p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
							Znajdziesz tutaj najlepsze komputery, podzespoły i akcesoria w atrakcyjnych cenach. Zbuduj swój wymarzony zestaw z nami!
						</p>

						<div className="pt-6">
							<Link
								href="/product-list"
								className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg hover:shadow-blue-500/40"
							>
								Zobacz produkty <span className="ml-2">→</span>
							</Link>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
