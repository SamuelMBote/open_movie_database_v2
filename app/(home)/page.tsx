"use client"
import fetchAPI from "@/actions/fetchAPI";
import Search from "@/classes/Search";
import SearchParameters from "@/classes/SearchParameters";
import MainPanel from "@/components/MainPanel";
import { SearchFormType } from "@/components/MainPanel/AsideNavSearch";
import PagesControl from "@/components/PagesControl";
import PosterComponent from "@/components/Poster";
import fetchSearch from "@/functions/fetchSearch";
import useSearchStore from "@/store/useSearchStore";
import { useEffect, useEffectEvent } from "react";
import { toast } from "sonner";


export default function Home() {
  const { parameters, searchData, setSearchData } = useSearchStore()

  useEffect(() => {
    const getData = async () => {
      const data = await fetchSearch(parameters)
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
        <PagesControl totalResults={searchData.totalResults} currentPage={1} />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 *:bg-white *:w-full *:rounded-xl">
          {searchData.Search.map(item => {
            return <PosterComponent key={item.imdbID} {...item} />
          })}
          <div className="col-span-2 hidden md:block">

            {searchData.totalResults}
            {searchData.Response}
          </div>
        </div>
      </div>}
    </MainPanel>
  );

}
