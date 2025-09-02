import React from "react";

const Home = () => {
  return (
    <div className="flex flex-1 items-center justify-center px-6 pt-10">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to <span className="text-blue-500">Exam Portal</span>
        </h1>
        <p className="text-lg text-zinc-400 mb-8">
          A simple and secure platform where students can take exams online.
          Register yourself, login, and start your exam with multiple choice
          questions, a live countdown timer, and instant results! 🚀
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </a>
          <a
            href="/register"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Register
          </a>
        </div>

        <div className="mt-10 text-left bg-zinc-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">✨ Features</h2>
          <ul className="list-disc list-inside text-zinc-400 space-y-2">
            <li>User Registration & Login with authentication</li>
            <li>Start exam with random MCQs</li>
            <li>Navigation through questions (Next/Previous)</li>
            <li>Countdown timer with auto-submit</li>
            <li>Score calculation and instant result</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
