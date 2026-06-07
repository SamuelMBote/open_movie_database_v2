'use client'
import IPoster from '@/interfaces/Data/IPoster'
import Image from 'next/image'
import React from 'react'
import { Skeleton } from '../ui/skeleton'
import { useRouter } from 'next/navigation'

const PosterComponent: React.FC<IPoster> = ({ Title, Poster, imdbID, Type }) => {
  const [hasError, setHasError] = React.useState(false)
  const [loadedImage, setLoadedImage] = React.useState(false)
  const router = useRouter()
  function goTo() {
    const route = `/${Type}/${imdbID}`
    router.push(route)
  }
  if (hasError) {
    return <article onClick={() => { goTo() }} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">
      <Skeleton className="w-full h-full bg-gray-300 object-cover "
      />
      <div className="absolute inset-0 backdrop-blur-sm rounded-xl" >
        <div className="absolute inset-0 flex items-center justify-center p-3 ">
          <span className="">{Title}</span>
        </div></div>

    </article >
  }

  return (
    <article onClick={() => { goTo() }} className="relative overflow-hidden rounded-xl group pointer-events-auto cursor-pointer">

      <Skeleton style={{ minWidth: '300px', minHeight: '300px' }} className={` bg-gray-300 object-cover ${loadedImage ? 'hidden' : 'block'}`}
      />
      <Image
        loading="eager"
        width={300}
        height={300}
        alt={Title}
        src={Poster}
        onError={() => { setHasError(true) }}
        onLoad={() => setLoadedImage(true)}
        className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-105 ${!loadedImage ? 'hidden' : 'block'} transition duration-200`}
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="absolute inset-0 flex items-center justify-center p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <span className="text-white">{Title}</span>
      </div>
    </article>
  )
}

export default PosterComponent
