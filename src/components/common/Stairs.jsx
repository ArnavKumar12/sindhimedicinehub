import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)
const Stairs = (props) => {
    const currentPath = useLocation().pathname;  
    const stairParent = useRef(null)
    const PageRef = useRef(null)

    useGSAP(function(){
        const tl = gsap.timeline();

        tl.to(stairParent.current, {
            display: 'block'
        });

        tl.from('.stairs',{
            height:0,
            stagger : {
                amount : -0.3
            }
        });

        tl.to('.stairs',{
            y :'100%',
            stagger : {
                amount : -0.3
            }
        });

        tl.to(stairParent.current, {
            display:'none'
        });

        tl.to('.stairs',{
            y :'0%',
        })

        gsap.from(PageRef.current, {
            opacity : 0,
            delay : 1.2,
            scale : 1.2,
            duration: 1,  
            onComplete: () => {
                ScrollTrigger.refresh();
            }
        })
    },[currentPath])

  return (
   
    <div>
        <div ref={stairParent} className='h-screen w-screen fixed z-10'>
        <div className='h-screen w-screen fixed flex'>
            <div className='stairs h-full w-1/5 bg-black'></div>
            <div className='stairs h-full w-1/5 bg-black'></div>
            <div className='stairs h-full w-1/5 bg-black'></div>
            <div className='stairs h-full w-1/5 bg-black'></div>
            <div className='stairs h-full w-1/5 bg-black'></div>
        </div>
        </div>

        <div ref={PageRef} className=''>
            {props.children}
        </div>
        
    </div>
  )
}

export default Stairs
