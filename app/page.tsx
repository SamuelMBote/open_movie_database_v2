'use client';
import SearchParameters from "@/classes/SearchParameters";

export default function Home() {
  const search_parameters = new SearchParameters()
  search_parameters.s = 'Star Wars';
  search_parameters.type = 'movie'
  search_parameters.page = 2

  return (
    <div className="flex flex-col gap-4 lg:gap-2">
      <nav className="bg-white m-2 p-2 rounded-xl">Header</nav>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 *:bg-white *:w-full *:h-52 *:rounded-xl">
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
        <div className="col-span-2 hidden md:block">

        </div>
      </div>
    </div>
  );
}
