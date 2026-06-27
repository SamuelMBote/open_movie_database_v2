import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import { useState } from "react";
import { toast } from "sonner";

export default function useFetch<T extends Search | FullMovie>() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<T | null>(null)


  async function fetchData<T>(localAPIURL: string, parameters: URLSearchParams) {

    try {
      setLoading(true)
      const response = await fetch(localAPIURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: parameters.toString(),
      });
      if (!response.ok) {
        throw new Error('Erro na requisicao')
      }
      if (response.status !== 200) {
        throw new Error('FAIL')
      }
      const data = await response.json();
      if (!data) {
        throw new Error('Error on request movie')
      }
      setData(data.data)
      setLoading(false)
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message, { description: 'Warning!' })
      }
      setLoading(false)
    }
  }

  return {
    loading, data, fetchData
  };
}
