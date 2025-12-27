import React from 'react'
import {assets} from '../assets/assets'

const Navbar = ({setToken}) => {
  return (
    <>
    <div className='flex items-center py-2 px-[4%] justify-between'>
      <h1 className='mb-5  text-3xl font-bold tracking-wide '>Satvik Clothing</h1>
        <button onClick={()=>setToken('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full'>Logout</button>

    </div>
    
    </>
  )
}

export default Navbar