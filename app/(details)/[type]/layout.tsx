import type { Metadata } from "next";
import "@/app/globals.css";
export const metadata: Metadata = {
  title: "OMDBv²",
  description: "Desenvolvendo com os dados da OMDB API",
};

export default function MovieLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang="en">
      <body>
        <main className="bg-red-500">
          {children}</main>
      </body>
    </html>



  );
}
