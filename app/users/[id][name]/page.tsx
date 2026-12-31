import React from 'react'



const UserDetailsPage = async({params}:{params:Promise<{id:string,name:string}>}) => {

    const {id,name}=await params

  return (
    <div>

        <h2>Details of user id #{id}</h2>
<p>Name of User is {name}</p>
      
    </div>
  )
}

export default UserDetailsPage
