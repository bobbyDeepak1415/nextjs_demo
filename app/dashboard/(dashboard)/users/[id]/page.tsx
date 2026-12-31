import React from 'react'

type User={
    params:Promise<{id:string}>
}
const UserDetailsPage = async({params}:User) => {

    const {id}=await params

  return (
    <div>
      <h2>Details of user # {id}</h2>
      {/* <p>Name: {name} </p> */}
    </div>
  )
}

export default UserDetailsPage
