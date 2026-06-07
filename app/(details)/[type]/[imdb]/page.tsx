
import fetchAPI from '@/actions/fetchAPI'
import FullMovie from '@/classes/FullMovie'
import IDTitleParameters from '@/classes/IDTitleParameters'
import DetailPanel from '@/components/DetailPanel'
import Image from 'next/image'


const PageDetail = async ({ params }: { params: Promise<{ imdb: string, type: string }> }) => {
  const { imdb, type } = await params
  const movie_search = new IDTitleParameters()
  movie_search.i = imdb
  movie_search.plot = 'full'

  const data = await fetchAPI<FullMovie>(movie_search.parameters)
  if (!data) {
    return
  }
  return (
    <div className='grid grid-cols-3 gap-4'>
      <div className='flex flex-col'>
        <Image
          width={1080}
          height={1920}
          src={data.Poster}
          alt={data.Title}
          className='w-full h-full' />
      </div>
      <div className='col-span-2 grid grid-cols-2 *:flex *:flex-col *:gap-4'>
        <div className=''>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Director</span>
            {data.Director}
          </p>
          <ul className='text-white '><span className='font-bold mr-4'>Actors:</span>{String(data.Actors).split(', ').map((actor, index) => <li key={index} >{actor}</li>)}</ul>

          <ul className='text-white '><span className='font-bold mr-4'>Genre:</span>{String(data.Genre).split(', ').map((genre, index) => <li key={index} >{genre}</li>)}</ul>

          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Awards</span>
            {data.Awards}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>MetaScore</span>
            {data.Metascore}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>DVD:</span>{data.DVD}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>BoxOffice:</span>{data.BoxOffice}
          </p>
        </div>
        <div className=''>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Country:</span>{data.Country}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Plot:</span>{data.Language}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Plot:</span>{data.Plot}
          </p>



        </div>

        <div>

        </div>
      </div>
    </div>)
}

export default PageDetail
