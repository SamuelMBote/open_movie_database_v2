
import fetchAPI from "@/actions/fetchAPI";
import Search from "@/classes/Search";
import SearchParameters from "@/classes/SearchParameters";
import MainPanel from "@/components/MainPanel";
import PagesControl from "@/components/PagesControl";
import PosterComponent from "@/components/Poster";
import EType from "@/enums/ETypes";


export default async function Home() {
  const search_parameters = new SearchParameters()
  search_parameters.s = 'Star Wars';
  search_parameters.type = EType.SERIES
  search_parameters.page = 2
  const data = await fetchAPI<Search>(search_parameters.parameters)
  if (data == null) {
    return <div></div>
  }
  return (
    <MainPanel>
      <div className="flex flex-col gap-4 lg:gap-2">
        <PagesControl totalResults={data.totalResults} currentPage={search_parameters.page || 1} />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 *:bg-white *:w-full *:rounded-xl">
          {data.Search.map(item => {
            return <PosterComponent key={item.imdbID} {...item} />
          })}
          <div className="col-span-2 hidden md:block">

            {data.totalResults}
            {data.Response}
          </div>
        </div>
      </div>
    </MainPanel>
  );
}
