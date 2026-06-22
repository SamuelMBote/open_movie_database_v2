'use client'
import IPoster from '@/interfaces/Data/IPoster'
import Image from 'next/image'
import React, { useEffect, useRef } from 'react'
import { Skeleton } from '../ui/skeleton'
import { useRouter } from 'next/navigation'
import { Spinner } from '../ui/spinner'
import fetchFullMovie from '@/functions/fetchFullMovie'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '../ui/carousel'
import { Card, CardContent } from '../ui/card'
import useHoverDelay from '@/hooks/useHoverDelay'
import Autoplay from 'embla-carousel-autoplay'



const PosterComponent: React.FC<IPoster> = ({ Title, Poster, imdbID, Type }) => {
  const [hasError, setHasError] = React.useState(false)
  const [loadedImage, setLoadedImage] = React.useState(false)
  const [loadingPlot, setLoadingPlot] = React.useState(false)
  const [shortPlot, setShortPlot] = React.useState<string | null>(null)
  const router = useRouter()

  const hasLoadedPlot = useRef(false);
  const loadPlot = React.useCallback(async () => {
    if (hasLoadedPlot.current) return;
    setLoadingPlot(true);
    try {
      const data = await fetchFullMovie(imdbID, 'short');
      setShortPlot(data?.Plot ?? null);
      hasLoadedPlot.current = true;

    } finally {
      setLoadingPlot(false);
    }
  }, [imdbID]);

  const hoverEvents = useHoverDelay(loadPlot, 3000);

  const goTo = () => router.push(`/${Type}/${imdbID}`);

  useEffect(() => {
    router.prefetch(`/${Type}/${imdbID}`);
  }, [router, Type, imdbID]);

  const skeletonStyle = {
    minWidth: '300px', minHeight: '300px',
    width: '300px',
    height: '300px'
  }
  return (
    <article onClick={goTo} {...hoverEvents} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">
      {hasError ? (<>
        <Skeleton style={skeletonStyle} className="w-full h-full bg-gray-400 object-cover"
        />
        <div className="absolute inset-0 backdrop-blur-sm rounded-xl" >
          <div className="absolute inset-0 flex items-center justify-center p-3 ">
            <span className="">{Title}</span>
          </div></div>
      </>) : (<>
        <Skeleton style={skeletonStyle} className={`w-full h-full bg-gray-400 object-cover ${loadedImage ? 'hidden' : 'block'}`}
        />
        <Image
          loading="eager"
          width={300}
          height={300}
          alt={Title}
          src={Poster}
          onError={() => { setHasError(true) }}
          onLoad={() => setLoadedImage(true)}
          className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-105 ${loadedImage ? 'opacity-100' : 'opacity-0'} transition duration-200`}
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        <div className="absolute inset-0 flex flex-col items-center-safe justify-center-safe p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 w-full h-full">
          <p className='text-white'>{Title}</p>
          {loadingPlot && <Spinner className='text-white' />}
          {shortPlot && <p className='text-white'>{shortPlot}</p>}
        </div></>)}

    </article>
  )
}

export default PosterComponent
