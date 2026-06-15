'use client'
import FullMovie from '@/classes/FullMovie'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { Skeleton } from '../ui/skeleton'
import useFullMovie from '@/store/useFullMovie'

type FullMovieData = {
  [K in keyof FullMovie as K extends 'extractObject' | 'object' ? never : K]: FullMovie[K]
}

type DetailPanelProps = {
  data: FullMovieData
}
const Paragraph = ({ children, spanText }: React.PropsWithChildren & { spanText: string }) => {
  if (!children) {
    return null
  }
  return <p className='text-white flex flex-col'>
    <span className='font-bold mr-4'>{spanText}:</span>
    {children}
  </p>
}
const TextToList = ({ spanText, value }: { spanText: string, value: string }) => {
  if (!value) return null;
  return <ul className='text-white '><span className='font-bold mr-4'>{spanText}:</span>{String(value).split(', ').map((data, index) => <li key={index} >{data}</li>)}</ul>

}
const DetailPanel = ({ data }: DetailPanelProps) => {
  const [hasError, setHasError] = React.useState(false)
  const { setMovieData, setActiveMovie } = useFullMovie()
  useEffect(() => {
    function updateHeader(activeMovie: boolean, movie_data: FullMovieData | null) {
      setActiveMovie(activeMovie)
      if (movie_data) setMovieData(movie_data)
    }
    updateHeader(true, data)
    return () => {
      updateHeader(false, null)
    }
  }, [data])


  return (
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-4'>

      <div className='aspect-9/16 w-full max-w-sm mx-auto my-auto flex xl:flex-col items-center justify-center'>
        {hasError && <Skeleton className={` w-full h-full   rounded-2xl bg-gray-400`} />}
        <Image
          width={720}
          height={1280}
          loading='eager'
          src={data.Poster}
          alt={data.Title}
          onError={() => setHasError(true)}
          className={`object-cover  rounded-2xl ${hasError ? 'hidden' : 'block'}`} />
      </div>
      <div className='col-spanText-2 grid grid-cols-1 sm:grid-cols-2 *:flex *:flex-col *:gap-4'>
        <div className=''>
          <Paragraph spanText='Director'>
            {data.Director}
          </Paragraph>
          <TextToList spanText='Writer(s)' value={data.Writer} />
          <TextToList spanText='Actor(s)' value={data.Actors} />
          <Paragraph spanText='Production'>
            {data.Production}
          </Paragraph>

          <TextToList spanText='Genre(s)' value={data.Genre} />

          <TextToList spanText='Award(s)' value={data.Awards} />

          <Paragraph spanText='Rated'>{data.Rated}
          </Paragraph>
          <Paragraph spanText='Runtime'>
            {data.Runtime}
          </Paragraph>
          <Paragraph spanText='Released'>{data.Released}
          </Paragraph>
        </div>
        <div className=''>
          <TextToList spanText='Country' value={data.Country} />

          <Paragraph spanText='Language'>
            {data.Language}
          </Paragraph>
          <Paragraph spanText='Plot'>
            {data.Plot}
          </Paragraph>
          <Paragraph spanText='Metascore'>
            {data.Metascore}
          </Paragraph>
          <Paragraph spanText='DVD'>
            {data.DVD}
          </Paragraph>
          <Paragraph spanText='BoxOffice'>
            {data.BoxOffice}
          </Paragraph>
          <ul className='text-white '><span className='font-bold mr-4'>Ratings:</span>{data.Ratings.map((ratings, index) => <li key={index} >{ratings.Source} - {ratings.Value}</li>)}</ul>

          <div className='flex flex-col gap-4'>
            <span className='font-bold mr-4 text-white'>IMBD Data:</span>
            <div className='flex gap-4'>
              <Paragraph spanText='ID'>
                {data.imdbID}
              </Paragraph>
              <Paragraph spanText="Votes">
                {data.imdbVotes}
              </Paragraph>
              <Paragraph spanText="Ratins">
                {data.imdbRating}
              </Paragraph>

            </div>
          </div>
          <Paragraph spanText='Website'>
            {data.Website}
          </Paragraph>
        </div>
      </div>
    </div >)
}

export default DetailPanel
