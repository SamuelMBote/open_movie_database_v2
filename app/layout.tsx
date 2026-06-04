import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AsideNavSearch from "@/components/AsideNavSearch";
import ResultsPanel from "@/components/ResultsPanel";
import SearchPanel from "@/components/SearchPanel";
import { Noto_Sans, Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";

const playfairDisplayHeading = Playfair_Display({subsets:['latin'],variable:'--font-heading'});

const notoSans = Noto_Sans({subsets:['latin'],variable:'--font-sans'});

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
      className={cn("antialiased", "font-sans", notoSans.variable, playfairDisplayHeading.variable)}
    >
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 p-2 flex">
          <SearchPanel>
            <AsideNavSearch />
            <ResultsPanel>{children}</ResultsPanel>
          </SearchPanel>
        </main>

        <Footer />
      </body>
    </html>
  );
}
