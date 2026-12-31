import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div>
      <h2>This is the root navbar</h2>
      {children}
    </div>
  )
}

export default layout
