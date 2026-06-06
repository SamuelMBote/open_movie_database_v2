import fetchAPI from "@/actions/fetchAPI"
import FullMovie from "@/classes/FullMovie"
import Search from "@/classes/Search"
import React from "react"

function useFetch<T extends Search | FullMovie>() {
  const [loading, setLoading] = React.useState<boolean>(false)
  const [data, setData] = React.useState<T | null>(null)
  const [error, setError] = React.useState<string>('')

  async function fetchData(params: URLSearchParams) {
    setLoading(true)
    try {
      const data = await fetchAPI<T>(params)
      setData(data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      if (error instanceof Error) {
        setError(error.message)
      }
      return null
    }
  }
  return { loading, data, error, fetchData }
}

export default useFetch
