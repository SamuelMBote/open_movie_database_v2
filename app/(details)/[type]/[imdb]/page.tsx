import fetchAPI from '@/actions/fetchAPI'
import FullMovie from '@/classes/FullMovie'
import IDTitleParameters from '@/classes/IDTitleParameters'
import React from 'react'

const PageDetail = async ({ params }: { params: Promise<{ imdb: string, type: string }> }) => {
  const { imdb, type } = await params
  const movie_search = new IDTitleParameters()
  movie_search.i = imdb

  const data = null
  // const data = await fetchAPI<FullMovie>(movie_search.parameters)
  return (
    <div>
      <p>Type: {type}</p>
      <p>IMDB: {imdb}</p>

    </div>
  )
}

export default PageDetail
