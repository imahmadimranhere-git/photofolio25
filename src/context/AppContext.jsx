import { createContext, useContext, useState } from 'react'

export const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [imageID, setImageID] = useState(1)
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  return (
    <AppContext.Provider
      value={{
        imageID,
        setImageID,
        show,
        setShow,
        loading,      
        setLoading    
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useGlobal = () => {
  return useContext(AppContext)
}
