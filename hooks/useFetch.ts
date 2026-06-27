import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function useFetch<T extends Search | FullMovie>() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<T | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null);


  async function fetchData(localAPIURL: string, parameters: URLSearchParams) {

    try {
      abortControllerRef.current?.abort();

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setLoading(true)

      const response = await fetch(localAPIURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: parameters.toString(),
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error('Erro na requisicao')
      }

      const data = await response.json();
      if (!data) {
        throw new Error('Error on request movie')
      }
      setData(data.data as T)
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message, { description: 'Warning!' })
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  return {
    loading, data, fetchData
  };
}
