import React from 'react'
import { useNavigate } from 'react-router-dom'

const ExamStart = () => {

   const rules = [
    "This is an MCQ (Multiple Choice Questions) test.",
    "You have a total time limit of 30 minutes to complete the test.",
    "Once you start, the timer will begin and cannot be paused.",
    "Each question has only one correct answer (single choice).",
    "You must select an option to proceed to the next question.",
    "Do not refresh or close the browser during the test.",
    "Be respectful and do not attempt to cheat.",
    "Your answers will be submitted automatically when time runs out.",
    "Good luck!",
  ];


  const navigate = useNavigate()
  return (
    
     <div className=" w-[90%]  mx-auto p-8 my-16 bg-zinc-700 rounded-lg shadow-md font-sans">
      <h1 className="text-3xl font-bold text-center text-zinc-100 mb-8">Rules & Regulations</h1>
      <ul className="list-disc list-inside space-y-3 text-gray-300">
        {rules.map((rule, index) => (
          <li key={index}>{rule}</li>
        ))}
      </ul>
      <button
        className="mt-10 block mx-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
        onClick={() => {navigate('/exam/start')} }
      >
        Start
      </button>
    </div>
  )
}

export default ExamStart