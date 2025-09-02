 
import {  Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ExamStart from '../pages/ExamStart'

const AppRouter = () => {
  return (
     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      <Route path="/exam_start" element={<ExamStart/>}/>
     </Routes>
  )
}

export default AppRouter