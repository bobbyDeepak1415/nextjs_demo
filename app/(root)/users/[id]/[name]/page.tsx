import React from 'react'

const UserDetailsPage = async({params}:{params:Promise<{id:string,name:string}>}) => {
  
    const {id,name}= await params
  
    return (
    <div>
      Details of user #{id}

      <p>Name: {name}</p>
    </div>
  )
}

export default UserDetailsPage
