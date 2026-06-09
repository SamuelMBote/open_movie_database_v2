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
  }, [])

  return (
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-4'>

      <div className='flex items-center justify-center'>
        <Skeleton className={`w-full h-full rounded-2xl bg-gray-400 ${!hasError ? 'hidden' : 'block'}`} />
        <Image
          width={1080}
          height={1920}
          src={data.Poster}
          alt={data.Title}
          onError={() => setHasError(true)}
          className={`w-full h-full rounded-2xl ${hasError ? 'hidden' : 'block'}`} />
      </div>
      <div className='col-span-2 grid grid-cols-1 sm:grid-cols-2 *:flex *:flex-col *:gap-4'>
        <div className=''>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Director</span>
            {data.Director}
          </p>

          <ul className='text-white '><span className='font-bold mr-4'>Writer:</span>{String(data.Writer).split(', ').map((writer, index) => <li key={index} >{writer}</li>)}</ul>

          <ul className='text-white '><span className='font-bold mr-4'>Actors:</span>{String(data.Actors).split(', ').map((actor, index) => <li key={index} >{actor}</li>)}</ul>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Production:</span>{data.Production}
          </p>

          <ul className='text-white '><span className='font-bold mr-4'>Genre:</span>{String(data.Genre).split(', ').map((genre, index) => <li key={index} >{genre}</li>)}</ul>

          <ul className='text-white '><span className='font-bold mr-4'>Awards:</span>{String(data.Awards).split(', ').map((award, index) => <li key={index} >{award}</li>)}</ul>

          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Rated:</span>{data.Rated}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Runtime:</span>{data.Runtime}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Released:</span>{data.Released}
          </p>
        </div>
        <div className=''>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Country:</span>{data.Country}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Language:</span>{data.Language}
          </p>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Plot:</span>{data.Plot}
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
          <ul className='text-white '><span className='font-bold mr-4'>Ratings:</span>{data.Ratings.map((ratings, index) => <li key={index} >{ratings.Source} - {ratings.Value}</li>)}</ul>

          <div className='flex flex-col gap-4'>
            <span className='font-bold mr-4 text-white'>IMBD Data:</span>
            <div className='flex gap-4'>
              <p className='text-white flex flex-col'>
                <span className='font-bold mr-4'>ID:</span>{data.imdbID}
              </p>
              <p className='text-white flex flex-col'>
                <span className='font-bold mr-4'>Votes:</span>{data.imdbVotes}
              </p>
              <p className='text-white flex flex-col'>
                <span className='font-bold mr-4'>Rating:</span>{data.imdbRating}
              </p>

            </div>
          </div>
          <p className='text-white flex flex-col'>
            <span className='font-bold mr-4'>Website:</span>{data.Website}
          </p>
        </div>
      </div>
    </div>)
}

export default DetailPanel
