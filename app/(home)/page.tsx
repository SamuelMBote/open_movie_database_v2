"use client"
import Search from "@/classes/Search";
import SearchParameters from "@/classes/SearchParameters";
import MainPanel from "@/components/MainPanel";
import PagesControl from "@/components/PagesControl";
import PosterComponent from "@/components/Poster";
import { Spinner } from "@/components/ui/spinner";
import countPages from "@/functions/countPages";
import useFetch from "@/hooks/useFetch";
import useSearchStore from "@/store/useSearchStore";
import { useEffect } from "react";

export default function Home() {
  const { parameters, searchData, setSearchData } = useSearchStore()
  const { loading, fetchData } = useFetch<Search>();

  useEffect(() => {
    if (!parameters.search.trim()) return
    let active = true

    async function loadResults() {
      const query = new SearchParameters(parameters)
      const page = parameters.page ?? 1
      query.page = page
      const results = await fetchData('/api/search', query.parameters)
      if (!active || !results) return

      setSearchData(results)
      if (page < countPages(results.totalResults)) {
        query.page = page + 1
        const next = await fetchData('/api/search', query.parameters)
        if (active && next) {
          setSearchData(new Search({
            ...results,
            Search: [...results.Search, ...next.Search.slice(0, 2)],
          }))
        }
      }
    }

    void loadResults()
    return () => { active = false }
  }, [parameters, fetchData, setSearchData])

  return (
    <MainPanel>
      {loading && <div className="container mx-auto flex items-center justify-center w-full h-full">
        <Spinner className="size-20 text-white text-center" />
      </div>
      }
      {(!loading && searchData) && <div className="flex flex-col gap-4 lg:gap-2">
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
