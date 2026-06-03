import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OMDBv²",
  description: "Desenvolvendo com os dados da OMDB API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <header className="h-40">
          <nav className="bg-blue-900 h-10"></nav>
        </header>
        <main className="flex-1 p-4 flex">
          <div className="flex gap-4  container mx-auto basis-[80%] rounded-2xl *:rounded-2xl *:p-2 *:bg-amber-200">
            <aside className="w-1/4">Teste</aside>
            <section className="flex-1 overflow-auto">{children}</section>
          </div>
        </main>

        <footer className=" h-10 text-center flex items-center justify-center">
          <p className="">Desenvolvido por Samuel MBote</p>
        </footer>
      </body>
    </html>
  );
}
