import React from 'react'

type User={
    params:Promise<{id:string,name:string}>
}
const UserDetailsPage = async({params}:User) => {

    const {id,name}=await params

  return (
    <div>
      <h2>Details of user # {id}</h2>
      <p>Name: {name} </p>
    </div>
  )
}

export default UserDetailsPage
