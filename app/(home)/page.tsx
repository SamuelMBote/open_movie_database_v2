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
import { useEffect, } from "react";

export default function Home() {
  const { parameters, searchData, setSearchData } = useSearchStore()
  const { loading, data, fetchData } = useFetch<Search>();
  const { loading: nextPageLoading, data: nextPageData, fetchData: fetchNextPageData } = useFetch<Search>();

  const getData = async () => {
    if (!parameters.search.trim()) return null
    const search_parameters = new SearchParameters(parameters);
    search_parameters.page = parameters?.page ?? 1
    await fetchData('/api/search', search_parameters.parameters)
  }
  const getNextPageData = async (page: number) => {
    if (!parameters.search.trim()) return null
    const search_parameters = new SearchParameters(parameters);
    search_parameters.page = page
    await fetchNextPageData('/api/search', search_parameters.parameters)
  }
  useEffect(() => {

    getData();
    return () => { }
  }, [parameters])


  useEffect(() => {
    if (data && parameters) {
      const totalResults = typeof data.totalResults === 'string' ? parseInt(data.totalResults) : data.totalResults
      const nextPage = parameters.page && parameters.page + 1
      const totalPages = countPages(totalResults)
      if (totalResults > 10 && nextPage && nextPage !== (totalPages + 1)) {
        getNextPageData(nextPage)
      } else {
        setSearchData(data)
      }
    }
  }, [data])

  useEffect(() => {
    if (data && nextPageData) {
      data.Search.push(...nextPageData.Search.slice(0, 2))
      setSearchData(data)
    }
  }, [nextPageData])

  return (
    <MainPanel>
      {(loading || nextPageLoading) && <div className="container mx-auto flex items-center justify-center w-full h-full">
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
