'use client'
import FullMovie from '@/classes/FullMovie'
import Image from 'next/image'
import { useEffect } from 'react'
import { Skeleton } from '../ui/skeleton'
import useFullMovie from '@/store/useFullMovie'
import Paragraph from './paragraph'
import TextToList from './text_to_list'
import useValidURL from '@/hooks/useValidURL'

type DetailPanelProps = {
  data: FullMovie
}

const DetailPanel = ({ data }: DetailPanelProps) => {

  const { movie, setMovieData, setActiveMovie } = useFullMovie()
  const { url, urlError, setURLError } = useValidURL(movie?.Poster ?? '')
  useEffect(() => {
    function updateHeader(activeMovie: boolean, movie: FullMovie | null) {
      setActiveMovie(activeMovie)
      if (movie) setMovieData(movie)
    }
    updateHeader(true, data)
    return () => {
      updateHeader(false, null)
    }
  }, [data])

  if (!movie) return <div></div>
  return (
    <div className='columns-1 md:columns-2 lg:columns-3 gap-4 '>
      <div className=''>
        {urlError && <Skeleton style={{ width: '100%', height: '100%', minHeight: '500px', maxHeight: '500px' }} className={`aspect-9/16 w-full h-full rounded-2xl bg-gray-400`} />}
        {url && <Image
          width={720}
          height={1280}
          loading='eager'
          src={url?.href ?? ''}
          alt={movie.Title}
          onError={() => setURLError(true)}
          className={`object-contain w-full  rounded-2xl ${urlError ? 'hidden' : 'block'}`} />}

        <Paragraph spanText='Director'>
          {movie.Director}
        </Paragraph>
        <TextToList spanText='Writer(s)' value={movie.Writer} />
        <TextToList spanText='Actor(s)' value={movie.Actors} />
        <Paragraph spanText='Production'>
          {movie.Production}
        </Paragraph>

        <TextToList spanText='Genre(s)' value={movie.Genre} />

        <TextToList spanText='Award(s)' value={movie.Awards} />

        <Paragraph spanText='Rated'>{movie.Rated}
        </Paragraph>
        <Paragraph spanText='Runtime'>
          {movie.Runtime}
        </Paragraph>
        <Paragraph spanText='Released'>{movie.Released}
        </Paragraph>

        <TextToList spanText='Country' value={movie.Country} />

        <TextToList spanText='Language' value={movie.Language} />

        <Paragraph spanText='Plot'>
          {movie.Plot}
        </Paragraph>
        <Paragraph spanText='Metascore'>
          {movie.Metascore}
        </Paragraph>
        <Paragraph spanText='DVD'>
          {movie.DVD}
        </Paragraph>
        <Paragraph spanText='BoxOffice'>
          {movie.BoxOffice}
        </Paragraph>
        <ul className='text-white '><span className='font-bold mr-4'>Ratings:</span>{movie.Ratings.map((ratings, index) => <li key={index} >{ratings.Source} - {ratings.Value}</li>)}</ul>

        <div className='flex flex-col gap-4'>
          <span className='font-bold mr-4 text-white'>IMBD Data:</span>
          <div className='flex gap-4'>
            <Paragraph spanText='ID'>
              {movie.imdbID}
            </Paragraph>
            <Paragraph spanText="Votes">
              {movie.imdbVotes}
            </Paragraph>
            <Paragraph spanText="Ratins">
              {movie.imdbRating}
            </Paragraph>

          </div>
        </div>
        <Paragraph spanText='Website'>
          {movie.Website}
        </Paragraph>
      </div>
    </div >)
}

export default DetailPanel
