import React from 'react'

type UserDetails={
    params:Promise<{id:string}>
}

const UserDetails = async({params}:UserDetails) => {

    const {id}=await params

  return (
    <div>

        Details of User #{id}
      
    </div>
  )
}

export default UserDetails
