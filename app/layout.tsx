import type { Metadata } from "next";
import './global.css';

export const metadata: Metadata = {
  title: "Sklep Komputerowy 2025PL",
  description: "Sklep komputerowy stworzony przez Imię Nazwisko",
};

import Header from '../components/Header';
import Footer from '../components/Footer';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
