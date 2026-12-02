import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'

const Home = () => {
  return (
    <>
      <div className='h-screen w-screen fixed'>
        <Video/>
      </div>

      <div className='h-screen w-screen relative flex flex-col justify-between  pb-3'>
        <div><HomeHeroText/></div>
        <div><HomeBottomText/></div>
      </div>
      
    </>
  )
}

export default Home








