import Search from "@/classes/Search";
import SearchParameters from "@/classes/SearchParameters";
import { SearchFormType } from "@/components/MainPanel/AsideNavSearch";
import { toast } from "sonner";

export default async function fetchSearch(parameters: SearchFormType): Promise<Search | null> {
  if (!parameters.search.trim()) return null
  const search_parameters = new SearchParameters(parameters);

  try {
    const response = await fetch('/api/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: search_parameters.parameters.toString(),
    });
    if (!response.ok) {
      throw new Error('Erro na requisicao')
    }
    if (response.status !== 200) {
      throw new Error('FAIL')
    }
    const data = await response.json();
    if (data.data && data.data.Response === 'True') {
      return data.data as Search
    }
    else {
      throw new Error('Error on request movie')
    }

  } catch (error) {
    console.error(error)
    if (error instanceof Error) {
      toast.error(error.message, { description: 'Warning!' })
    }
    return null
  }
}
