import { useState } from "react";
import axios from "../utils/axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { appContext } from "../Wrapper";

const ExamPage = () => {
  const [resultData, setResultData] = useContext(appContext);
  const [questions, setQuestions] = useState([]);

  const navigate = useNavigate();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitHandler = async (data) => {
    console.log(data, "see data  ");

    try {
      const response = await axios.post("/exam/start", { data });
      if (response.status == 200) {
        toast.success("answer submitted");
        setResultData(response.data);
        navigate("/result");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      console.error("Server Error", err.message);
    }
  };

  const questionBank = async () => {
    try {
      const response = await axios.get("/exam/start");
      console.log(response.data.questions);
      setQuestions(response.data.questions);
    } catch (err) {
      console.error("Error", err.message);
    }
  };

  useEffect(() => {
    questionBank();
  }, []);

  return (
    <div className="py-5">
      <h1 className="text-2xl place-self-center font-medium ">Mcq question</h1>
      <form
        action=""
        onSubmit={handleSubmit(submitHandler)}
        className="place-self-center w-[90%] flex flex-col gap-4 "
      >
        {questions.length > 0 ? (
          <ul className="space-y-5 pt-4">
            {questions.map((mcq, idx) => (
              // <h1>hello</h1>
              <li key={mcq._id} className="p-3 border rounded-lg shadow">
                <p className="font-medium">
                  {idx + 1}. {mcq.question}
                </p>
                <ul className="ml-4 mt-2 list-disc  ">
                  {mcq.options.map((opt, i) => (
                    <lable
                      key={i}
                      className="flex items-center gap-2 cursor-pointer hover:scale-[0.99] active:text-green-400"
                    >
                      <input
                        {...register(mcq._id, { required: true })}
                        value={i + 1}
                        type="radio"
                      />
                      {opt}
                    </lable>
                  ))}
                </ul>
                {errors[mcq._id] && (
                  <p className="text-red-500 text-sm mt-1">
                    Please select an answer.
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading questions...</p>
        )}

        <button className="bg-blue-500 px-4 py-1 rounded-xl active:scale-[0.9]">
          submit
        </button>
      </form>
    </div>
  );
};

export default ExamPage;
