import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Noto_Sans, Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import { ThemeProvider } from "next-themes";

const playfairDisplayHeading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' });

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "OMDBv²",
  description: "Desenvolvendo com os dados da OMDB API",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", "font-sans", notoSans.variable, playfairDisplayHeading.variable)
      }
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-white dark:bg-ocean-300">
        <ThemeProvider attribute={'class'} defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          <main className="flex-1 flex p-2 lg:p-0">
            {children}
          </main>
          <Footer />
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
