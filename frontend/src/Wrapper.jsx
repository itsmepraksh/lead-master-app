import { createContext, useState } from "react"


export const appContext = createContext()

const Wrapper = (props) => {
    const [userData, setUserData] = useState([])
  return (
    <appContext.Provider value={[userData,setUserData]}>
        {props.children}
    </appContext.Provider >
  )
}

export default Wrapper