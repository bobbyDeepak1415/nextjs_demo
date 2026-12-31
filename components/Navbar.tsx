import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    
       <nav className=" flex gap-4 text-4xl m-3">
        <Link href='/'>Home</Link>
        <Link href='/about'>About</Link>
        <Link href='/users'>Users</Link>
        <Link href='/dashboard/create'>Create</Link>
        <Link href='/dashboard/contact'>Contact</Link>
        
       </nav>

    
  )
}

export default Navbar
