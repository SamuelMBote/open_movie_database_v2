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
    <div className="min-h-full container mx-auto basis-[80%] my-auto rounded-2xl shadow-2xl/30  p-2 bg-linear-to-t from-gray-500 to-gray-600 ">
      {children}
    </div>

  );
}
