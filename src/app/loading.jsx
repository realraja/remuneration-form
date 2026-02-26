'use client'
import React from 'react'
import { ScaleLoader } from 'react-spinners'

const loading = () => {
  return (
    <div className="h-[90vh] items-center text-center flex">
      <ScaleLoader className="m-auto"   height={120} color={"#3F6FD9"} /> 
    </div>
  )
}

export default loading