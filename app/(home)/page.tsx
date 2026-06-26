"use client"
import SearchParameters from "@/classes/SearchParameters";
import MainPanel from "@/components/MainPanel";
import PagesControl from "@/components/PagesControl";
import PosterComponent from "@/components/Poster";
import fetchSearch from "@/functions/fetchSearch";
import useSearchStore from "@/store/useSearchStore";
import { useEffect, } from "react";

export default function Home() {
  const { parameters, searchData, setSearchData } = useSearchStore()

  useEffect(() => {
    const getData = async () => {
      if (!parameters.search.trim()) return null
      const search_parameters = new SearchParameters(parameters);
      search_parameters.page = parameters?.page ?? 1
      const data = await fetchSearch(search_parameters)
      if (data)
        setSearchData(data)

    }
    getData();
    return () => { }
  }, [parameters])
  useEffect(() => {
  }, [searchData])
  return (
    <MainPanel>
      {searchData && <div className="flex flex-col gap-4 lg:gap-2">
        <PagesControl totalResults={searchData.totalResults} currentPage={parameters?.page ?? 1} />
        <div className="columns-2 md:columns-3 lg:columns-4 *:mb-4 gap-4 p-2 *:bg-white *:w-full *:rounded-xl">
          {searchData.Search.map(item => {
            return <PosterComponent key={item.imdbID} {...item} />
          })}

        </div>
      </div>}
    </MainPanel>
  );

}
