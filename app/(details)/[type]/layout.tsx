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
    <div className="flex-col lg:flex-row p-4 flex gap-2 container mx-auto my-auto rounded-2xl *:shadow-2xl/30 *:rounded-2xl *:p-2 *:bg-ocean-400 *:dark:bg-ocean-400">
      {children}
    </div>

  );
}
