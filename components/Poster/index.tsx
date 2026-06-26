'use client'
import IPoster from '@/interfaces/Data/IPoster'
import Image from 'next/image'
import React, { useEffect, useRef } from 'react'
import { Skeleton } from '../ui/skeleton'
import { useRouter } from 'next/navigation'
import fetchFullMovie from '@/functions/fetchFullMovie'
import useHoverDelay from '@/hooks/useHoverDelay'
import MovieCredits from './movie_credits'
import useValidURL from '@/hooks/useValidURL'



const PosterComponent: React.FC<IPoster> = ({ Title, Poster, imdbID, Type }) => {
  const [loadedImage, setLoadedImage] = React.useState(false)
  const [loadingPlot, setLoadingPlot] = React.useState(false)
  const [shortPlot, setShortPlot] = React.useState<string | null>(null)
  const [navigating, setNavigating] = React.useState(false);
  const router = useRouter()
  const hasLoadedPlot = useRef(false);
  const mounted = useRef(true);
  const { url, urlError, setURLError } = useValidURL(Poster)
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
    minHeight: '375px',
    maxHeight: '375px',
    width: '100%',
    height: '100%'
  }
  const articleStyle = {
    maxHeight: '375px',
    width: '100%',
    height: '100%'
  }

  return (
    <article onClick={goTo} {...hoverEvents} style={articleStyle} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">
      {urlError ? (<>
        <Skeleton style={skeletonStyle} className="w-full h-full bg-gray-400 object-cover"
        />

        <MovieCredits loading={loadingPlot} Title={Title} Plot={shortPlot} imageError={urlError} />
      </>) : (<>
        <Skeleton style={skeletonStyle} className={`w-full bg-gray-400 object-cover ${loadedImage ? 'hidden' : 'block'}`}
        />
        {url && <Image
          loading="eager"
          width={720}
          height={1280}
          alt={Title}
          src={url?.href ?? ''}
          onError={() => { setURLError(true) }}
          onLoad={() => setLoadedImage(true)}
          className={`w-full h-full object-contain transition-transform duration-200 group-hover:scale-105 ${loadedImage ? 'opacity-100' : 'opacity-0'} transition `}
        />}
        <MovieCredits loading={loadingPlot} Title={Title} Plot={shortPlot} imageError={urlError} />

      </>)}

    </article>
  )
}

export default React.memo(PosterComponent)
