'use client'
import IPoster from '@/interfaces/Data/IPoster'
import Image from 'next/image'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Skeleton } from '../ui/skeleton'
import { useRouter } from 'next/navigation'
import useHoverDelay from '@/hooks/useHoverDelay'
import MovieCredits from './movie_credits'
import useValidURL from '@/hooks/useValidURL'
import IDTitleParameters from '@/classes/IDTitleParameters'
import useFetch from '@/hooks/useFetch'
import FullMovie from '@/classes/FullMovie'



const PosterComponent: React.FC<IPoster> = ({ Title, Poster, imdbID, Type }) => {
  const [loadedImage, setLoadedImage] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [loadingPlot, setLoadingPlot] = useState(false)
  const [shortPlot, setShortPlot] = useState<string | null>(null)
  const [navigating, setNavigating] = useState(false);
  const { data, fetchData } = useFetch<FullMovie>()
  const router = useRouter()
  const hasLoadedPlot = useRef(false);
  const mounted = useRef(true);
  const { url, urlError } = useValidURL(Poster)
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);


  const loadPlot = useCallback(async () => {
    if (hasLoadedPlot.current) return;
    setLoadingPlot(true);
    try {
      if (!imdbID) return null
      const search_parameters = new IDTitleParameters();
      search_parameters.i = imdbID
      search_parameters.plot = 'short'
      await fetchData('/api/movie', search_parameters.parameters);
      hasLoadedPlot.current = true;
    } finally {
      setLoadingPlot(false);
    }
  }, [imdbID]);


  useEffect(() => {
    const setPlot = () => {
      setShortPlot(data?.Plot || null)
    }
    if (data) {
      setPlot()
    }
  }, [data])

  const prefetchRoute = useCallback(() => {
    router.prefetch(`/${Type}/${imdbID}`);
  }, [router, Type, imdbID]);

  const { onMouseEnter, onMouseLeave, onTouchEnd, blockTouchClick, showOverlay } = useHoverDelay(() => {
    prefetchRoute();
    loadPlot();
  }, 3000);


  const goTo = () => {
    if (navigating) return;

    // Block the synthetic click fired right after the 1st touchend
    if (blockTouchClick()) return;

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

  const hasError = urlError || imageError
  return (
    <article onClick={goTo} title='1 clik to Plot, 2 clicks to Full Movie Data' onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onTouchEnd={onTouchEnd} style={articleStyle} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">
      {(!loadedImage || hasError) &&
        <Skeleton style={skeletonStyle} className="w-full h-full bg-ocean-200 object-cover" />
      }
      {url && <Image
        loading="eager"
        width={720}
        height={1280}
        alt={Title}
        src={url?.href ?? ''}
        onError={() => { setImageError(true) }}
        onLoad={() => setLoadedImage(true)}
        className={`w-full h-full object-contain transition-transform duration-200 group-hover:scale-105 ${loadedImage ? 'opacity-100' : 'opacity-0'} transition `}
      />}
      <MovieCredits loading={loadingPlot} Title={Title} Plot={shortPlot} imageError={hasError} isActive={showOverlay} />
    </article>
  )
}

export default React.memo(PosterComponent)
