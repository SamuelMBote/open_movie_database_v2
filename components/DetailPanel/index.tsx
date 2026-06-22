'use client'
import FullMovie from '@/classes/FullMovie'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { Skeleton } from '../ui/skeleton'
import useFullMovie from '@/store/useFullMovie'
import Paragraph from './paragraph'
import TextToList from './text_to_list'



type DetailPanelProps = {
  data: FullMovie
}

const DetailPanel = ({ data }: DetailPanelProps) => {
  const [hasError, setHasError] = React.useState(false)
  const { movie, setMovieData, setActiveMovie } = useFullMovie()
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
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-4'>

      <div className='aspect-9/16 w-full max-w-sm mx-auto my-auto flex xl:flex-col items-center justify-center'>
        {hasError && <Skeleton className={` w-full h-full   rounded-2xl bg-gray-400`} />}
        <Image
          width={720}
          height={1280}
          loading='eager'
          src={movie.Poster}
          alt={movie.Title}
          onError={() => setHasError(true)}
          className={`object-cover  rounded-2xl ${hasError ? 'hidden' : 'block'}`} />
      </div>
      <div className='col-span-2 grid grid-cols-1 sm:grid-cols-2 *:flex *:flex-col *:gap-4'>
        <div className='w-full'>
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
        </div>
        <div className='w-full'>
          <TextToList spanText='Country' value={movie.Country} />

          <Paragraph spanText='Language'>
            {movie.Language}
          </Paragraph>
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
      </div>
    </div >)
}

export default DetailPanel
