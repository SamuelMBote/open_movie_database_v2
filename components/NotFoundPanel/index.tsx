"use client"
import useNotFound from '@/store/useNotFound'
import Image from 'next/image'
import React, { useEffect } from 'react'
import Logo from '@/public/logo512.png'

const NotFoundPanel = () => {
  const { setNotFound } = useNotFound()
  useEffect(() => {
    function toggleNotFound(value: boolean) {
      setNotFound(value)
    }
    toggleNotFound(true)
    return () => {
      toggleNotFound(false)
    }
  }, [])
  return (
    <div className='container mx-auto flex items-center justify-center'>
      <Image loading='eager' width={512} height={512} src={Logo} alt='Logo' />
    </div>

  )
}

export default NotFoundPanel
