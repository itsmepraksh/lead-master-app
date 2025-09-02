import { useContext } from "react"
import { appContext } from "../Wrapper"
import { useNavigate } from "react-router-dom"

 
const Result = () => {
  const [resultData, setResultData] = useContext(appContext)

  const navigate = useNavigate()

  console.log(resultData ? resultData : "result loading..")
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-800 p-6">
      <div className="bg-zinc-900 text-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-zinc-100 mb-4">
          🎉 Your Result
        </h1>

        {/* Score Section */}
        <p className="text-lg text-zinc-400">Total Score</p>
        <p className="text-5xl font-extrabold text-emerald-400 drop-shadow-md mt-2">
          {resultData ? resultData.score : "Loading..."}
        </p>

        {/* Divider */}
        <div className="my-6 h-[1px] bg-zinc-700"></div>

        {/* Extra Info */}
        <p className="text-zinc-300">
          {resultData
            ? `You answered ${resultData.score} out of ${resultData.total} correctly.`
            : "We are calculating your results..."}
        </p>

        {/* Action Button */}
        <button onClick={()=>{navigate('/exam/start')}} className="mt-6 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-md">
          Try Again
        </button>
        
      </div>
    </div>
  )
}

export default Result