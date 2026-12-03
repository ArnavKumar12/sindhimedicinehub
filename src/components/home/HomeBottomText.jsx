
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex justify-center items-center gap-4'>
      <Link className='uppercase text-[6.5vw]  hover:border-[#D3FD50] hover:text-[#D3FD50] border-2 border-white rounded-full px-7 pt-6.5 leading-19' to='./services'>Services</Link>
      <Link className='uppercase text-[6.5vw]  hover:border-[#D3FD50] hover:text-[#D3FD50] border-2 border-white rounded-full px-7 pt-6.5 leading-19' to ='./about-us'>About Us</Link>
    </div>
  )
}

export default HomeBottomText
