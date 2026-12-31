import React from 'react'
import UserDetailsPage from './[id][name]/page'
import Link from 'next/link'
const users=[
    {
        id:1,name:"Bobby",desc:"ipsum dolor, sit amet consectetur adipisicing elit. Debitis, molestiae?"
    },
    {
        id:2,name:"Deepak",desc:"ipsum dolor, sit amet consectetur adipisicing elit. Debitis, molestiae?"
    },
    {
        id:1,name:"Leo",desc:"ipsum dolor, sit amet consectetur adipisicing elit. Debitis, molestiae?"
    },
]



const Users = () => {
  return (
    <div>
      <h2>

      This is the create page
      </h2>

      {users.map((user)=>{
        return <Link href={`/users/${user.id}${user.name}`}></Link>
      })}
    </div>
  )
}

export default Users
