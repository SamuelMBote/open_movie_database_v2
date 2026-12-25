import FullMovie from "@/classes/FullMovie";
import Search from "@/classes/Search";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function useFetch<T extends Search | FullMovie>() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<T | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null);


  const fetchData = useCallback(async (localAPIURL: string, parameters: URLSearchParams) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    setLoading(true)
    setData(null)

    try {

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
      if (!data?.data) {
        throw new Error('Error on request movie')
      }
      if (controller.signal.aborted) return null
      setData(data.data as T)
      return data.data as T
    } catch (error) {
      if (controller.signal.aborted) return null
      if (error instanceof Error) {
        toast.error(error.message, { description: 'Warning!' })
      }
      return null
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
    };
  }, []);

  return {
    loading, data, fetchData
  };
}
