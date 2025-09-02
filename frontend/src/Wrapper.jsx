import { createContext, useState } from "react"


export const appContext = createContext()

const Wrapper = (props) => {
    const [resultData, setResultData] = useState(null)
  return (
    <appContext.Provider value={[resultData, setResultData]}>
        {props.children}
    </appContext.Provider >
  )
}

export default Wrapper