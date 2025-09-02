import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ExamStart from "../pages/ExamStart";
import ExamPage from "../pages/ExamPage";
import Result from "../pages/Result";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/exam" element={<ExamStart />} />
      <Route path="/exam/start" element={<ExamPage />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
};

export default AppRouter;
