import Link from 'next/link'
import React from 'react'


const users=[
    {id:1,name:"Bobby",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit."},
    {id:2,name:"Deepak",desc:"Lorem ipsum dolor sit amet."},
    {id:3,name:"Leo",desc:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga, quasi?"},
    {id:4,name:"King",desc:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga, quasi?"},
]





const Users = () => {
  return (
    <div>
      <h1>This is the users page</h1>
<ul>

{users.map((user)=>(
    <li key={user.id}><Link href={`/users/${user.id}/${user.name}`}>{user.name}</Link></li>
))}
</ul>

    </div>
  )
}

export default Users
