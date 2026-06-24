'use client'
import IPoster from '@/interfaces/Data/IPoster'
import Image from 'next/image'
import React, { useEffect, useRef } from 'react'
import { Skeleton } from '../ui/skeleton'
import { useRouter } from 'next/navigation'
import fetchFullMovie from '@/functions/fetchFullMovie'
import useHoverDelay from '@/hooks/useHoverDelay'
import MovieCredits from './movie_credits'



const PosterComponent: React.FC<IPoster> = ({ Title, Poster, imdbID, Type }) => {
  const [hasError, setHasError] = React.useState(false)
  const [loadedImage, setLoadedImage] = React.useState(false)
  const [loadingPlot, setLoadingPlot] = React.useState(false)
  const [shortPlot, setShortPlot] = React.useState<string | null>(null)
  const [navigating, setNavigating] = React.useState(false);
  const router = useRouter()
  const hasLoadedPlot = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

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

  const prefetchRoute = React.useCallback(() => {
    router.prefetch(`/${Type}/${imdbID}`);
  }, [router, Type, imdbID]);

  const hoverEvents = useHoverDelay(() => {
    prefetchRoute();
    loadPlot()
  }, 3000);


  const goTo = () => {
    if (navigating) return;

    setNavigating(true);
    router.push(`/${Type}/${imdbID}`);
  };


  const skeletonStyle = {
    minWidth: '100%', minHeight: '350px',
    width: '100%',
    height: '100%'
  }
  return (
    <article onClick={goTo} {...hoverEvents} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">
      {hasError ? (<>
        <Skeleton style={skeletonStyle} className="w-full h-full bg-gray-400 object-cover"
        />

        <MovieCredits loading={loadingPlot} Title={Title} Plot={shortPlot} imageError={hasError} />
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
          className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-105 ${loadedImage ? 'opacity-100' : 'opacity-0'} transition `}
        />
        <MovieCredits loading={loadingPlot} Title={Title} Plot={shortPlot} imageError={hasError} />

      </>)}

    </article>
  )
}

export default React.memo(PosterComponent)
