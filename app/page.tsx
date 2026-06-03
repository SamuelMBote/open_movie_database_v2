'use client';
import SearchParameters from "@/classes/SearchParameters";

export default function Home() {
  const search_parameters = new SearchParameters()
  search_parameters.s = 'Star Wars';
  search_parameters.type = 'movie'
  search_parameters.page = 2

  return (
    <div className="flex flex-col gap-2">
      <nav className="bg-white m-2 p-1">Header</nav>
      <div className="grid grid-cols-4 gap-4 p-2 m-4 *:bg-white *:w-full *:h-48">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div className="col-span-2">

        </div>
      </div>
    </div>
  );
}
