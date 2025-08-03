import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
<>
<div className="absolute inset-0 -z-10 h-16 w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
    <nav className='h-16 px-8 flex items-center justify-between text-black'>
      <div className='text-lg font-bold text-black'>
        <Link href="/"><span>Short<span className='text-rose-600'>L</span><span>inks</span></span></Link>
      </div>
        <ul className='flex items-center justify-center gap-4'>
            <Link href="/"><li className='list-none'>Home</li></Link>
            <Link href="/about"><li className='list-none'>About</li></Link>
            <Link href="/shorten"><li className='list-none'>Shorten</li></Link>
            <Link href="/contact"><li className='list-none'>Contact</li></Link>
            <li className='flex justify-center items-center gap-4'>
            <Link href="/github"><button className='bg-rose-500 shadow-lg px-4 rounded-xl text-white py-2'>Try Now</button></Link>
            <Link href="/github"><button className='bg-rose-500 shadow-lg px-4 rounded-xl text-white py-2'>GitHub</button></Link>
            </li>
        </ul>
    </nav>
</>
  )
}

export default Navbar
