import React, { createContext, useState } from 'react'
export let dataContext = createContext()
function Usercontext({children}) {

  let [title,setTitle] = useState("")
  let [addListing, setaddListing] = useState(false)
  let [addImage1,setaddimage1] = useState(null)
  
  let [addImage2,setaddimage2] = useState(null)
  let [addImage3,setaddimage3] = useState(null)
  let [price,setprice] = useState(null)
  let value = {
    title,
    setTitle,
    addListing,
    setaddListing,
    addImage1,
    setaddimage1,
    addImage2,
    setaddimage2,
    addImage3,
    setaddimage3,
    price,
    setprice
    
  }
  return (
    <div>
      <dataContext.Provider value={value}>
         {children}
      </dataContext.Provider>
    </div>
  )
}

export default Usercontext
