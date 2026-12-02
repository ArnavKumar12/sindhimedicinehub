import React from 'react'

const Video = () => {
  return (
    <div  className='h-full w-full'>
      <video autoPlay muted loop playsInline
      className='h-full w-full object-cover rounded-2xl'> 
        <source src="/sindhi.mp4"/>
      </video>
    </div>
  )
}

export default Video

