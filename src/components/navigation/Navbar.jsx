import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='fixed  z-15 w-screen'>
      <div className='flex justify-between top-0'>
      <div className=' p-3  h-19 w-36 object-cover'>
       {/* <img src="/maa.png" alt="logo" className=' h-20 max-w-3xs pl-3' /> */}

        <Link to="/" >
          <img
            src="/maa.png"
            alt="Logo"
            className=' h-20 max-w-3xs pl-3'
          />
        </Link>

      </div>
      <div className='h-12.5 w-[16vw] relative'>
        <div className='bg-black h-full w-full'></div>
        <div className='bg-emerald-700 top-0 absolute h-full w-full'></div>
      </div>
      
    </div>
    </div>
  )
}

export default Navbar
