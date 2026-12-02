import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const Agence = () => {

  const imageDivRef = useRef(null);  
  const imageRef = useRef(null);

  gsap.registerPlugin(ScrollTrigger)
  
  useGSAP(function() {
    const tl = gsap.timeline();
    
    tl.to(imageDivRef.current,{
      duration : 1.8,
      onUpdate:(elem) =>{
        imageRef.current.src = imageArray[0]
      }
    })

    tl.to(imageDivRef.current, {
        scrollTrigger : {
          trigger : imageDivRef.current,
          scroller : "body",
          // markers : true, 
          start : "top 22%",
          end : "top -78%",
          onUpdate:(elem)=> {
            let imageIndex;
            if(elem.progress < 1) {
              imageIndex = Math.floor(elem.progress * imageArray.length *0.8)
            } else {
              imageIndex = imageArray.length-1 
            }
            imageRef.current.src = imageArray[imageIndex];
            
          }
        },
    })    
  }) 


  const imageArray = [
    '/ceo.png',
    '/ceo.png',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
    'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
    'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6'
  ]

  return (
    <>

      <div className='Section1'>
    
        <div ref={imageDivRef} className='h-76 w-56 top-58 left-[30vw] sticky overflow-hidden border-red-300 ' >
          <img ref={imageRef} className='rounded-2xl h-full w-full' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
        </div>

        <div className='relative font-[font2] text-black' >
          
          <div className='text-[17vw] text-center mt-[17vh] leading-65 uppercase '>
            <h1>CEO. Akhil<br />Khatri</h1>
          </div>
          <div className='text-[3.6vw] w-[57vw] leading-14 ml-[41vw] pb-[7vh]'>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;I'm Akhil Khat, and I believe that good healthcare begins with trust, care, and access to the right medicines. Our goal is to make your healthcare journey easier by providing quality medicines, genuine healthcare products, and dependable service.
            For us, this is more than just a medical store it's a commitment to caring for our community and helping families take better care of their health. Every customer matters to us, and we strive to serve you with honesty, responsibility, and a personal touch.

            Your trust means everything to us, and your health will always be our priority.
          </div>
        </div>

        

      </div>
      <div className='h-[50vh] w-[50vw] left-[25vw] bg-black mt-10'></div>

    </>
  )
}

export default Agence


