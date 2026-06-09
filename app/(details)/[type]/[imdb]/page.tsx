
import fetchAPI from '@/actions/fetchAPI'
import FullMovie from '@/classes/FullMovie'
import IDTitleParameters from '@/classes/IDTitleParameters'
import DetailPanel from '@/components/DetailPanel'
import { Metadata, ResolvingMetadata } from 'next'
import { redirect } from 'next/navigation'
type MetadataProps = {
  params: Promise<{ imdb: string }>
}
export async function generateMetadata(
  { params }: MetadataProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { imdb } = await params

  const movie_search = new IDTitleParameters()
  movie_search.i = imdb
  movie_search.plot = 'full'

  const data = await fetchAPI<FullMovie>(movie_search.parameters)
  if (!data) {
    return {
      title: imdb,
      description: 'Not Found',
    }
  }
  return {
    title: data.Title,
    description: data.Plot,
  }
}
const PageDetail = async ({ params }: { params: Promise<{ imdb: string, type: string }> }) => {
  const { imdb } = await params
  const movie_search = new IDTitleParameters()
  movie_search.i = imdb
  movie_search.plot = 'full'

  const apiResponse = await fetchAPI<FullMovie>(movie_search.parameters)
  if (!apiResponse) {
    redirect('/')
  }

  const fullMovie = apiResponse

  return (
    <DetailPanel data={fullMovie.object} />)
}

export default PageDetail
