import Link from 'next/link'
import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div>
<nav className="text-3xl flex gap-5 m-2 p-1">
          <Link href='/'>Home</Link>
          <Link href='/about'>About</Link>
          <Link href='/dashboard/users'>Users</Link>
        </nav>
 
        {children}
      
      <p className="bottom-5 m-auto fixed text-center">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates, eius.</p>
        </div>


  )
}

export default layout
