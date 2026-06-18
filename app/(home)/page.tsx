"use client"
import fetchAPI from "@/actions/fetchAPI";
import Search from "@/classes/Search";
import SearchParameters from "@/classes/SearchParameters";
import MainPanel from "@/components/MainPanel";
import PagesControl from "@/components/PagesControl";
import PosterComponent from "@/components/Poster";
import useSearchStore from "@/store/useSearchStore";
import { useEffect, useEffectEvent } from "react";
import { toast } from "sonner";


export default function Home() {
  const { parameters, searchData, setSearchData } = useSearchStore()
  const data = null;
  useEffect(() => {
    async function getData() {
      if (!parameters.search.trim()) return
      const search_parameters = new SearchParameters(parameters);
      try {
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: search_parameters.parameters.toString(),
        });
        const data = await response.json();
        setSearchData(data)

      } catch (error) {
        console.error(error)
        if (error instanceof Error) {
          toast(error.message, { description: 'Warning!' })
        }
      }
    }
    getData();
    return () => { }
  }, [parameters])
  useEffect(() => {
    console.log(searchData)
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
