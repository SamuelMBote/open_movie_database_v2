import FullMovie from "@/classes/FullMovie";
import IDTitleParameters from "@/classes/IDTitleParameters";
import { toast } from "sonner";

export default async function fetchFullMovie(id: string, plot: IDTitleParameters['plot']): Promise<FullMovie | null> {
  if (!id) return null
  const search_parameters = new IDTitleParameters();
  search_parameters.i = id
  search_parameters.plot = plot
  try {
    const response = await fetch('/api/movie', {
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
      return data.data as FullMovie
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
