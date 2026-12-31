import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    
       <nav className=" flex gap-4 text-4xl m-3">
        <Link href='/dasboard/home'>Home</Link>
        <Link href='/dashboard/about'>About</Link>
        <Link href='/dashboard/users'>Users</Link>
        <Link href='/contact'>Contact</Link>
       </nav>

    
  )
}

export default Navbar
