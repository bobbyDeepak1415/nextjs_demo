import Link from 'next/link'
import React from 'react'


const users=[
    {id:1,name:"Bobby",desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit."},
    {id:2,name:"Deepak",desc:"Lorem ipsum dolor sit amet."},
    {id:3,name:"King",desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, in!"},
    {id:4,name:"Leo",desc:"Lorem ipsum dolor sit amet."},
]





const Users = () => {
  return (
    <div>
    <h1 className='font-bold' >Users List:</h1>
<div>

<ul>
    {users.map((user)=>{
        return <li key={user.id}><Link href={`/users/${user.id}/${user.name}`}>{user.name}</Link></li>
    })}
</ul>
    </div>

    </div>
  )
}

export default Users
