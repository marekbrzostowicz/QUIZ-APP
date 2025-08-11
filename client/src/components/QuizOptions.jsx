import React from "react";
import { FaBook, FaQuestionCircle, FaPlayCircle } from "react-icons/fa";

const QuizOptions = () => {
  return (
    <div className="flex justify-between gap-12 px-24 m-6 mt-24 text-xl text-center text-gray-400">
      <div className="flex flex-col items-center w-64 gap-4 px-12 py-24 border-l-2 shadow-2xl border-fuchsia-900 rounded-3xl bg-cyloDarker shadow-fuchsia-950">
        <p>WYBIERZ TEMATYKE</p>
        <FaBook size={30} className="text-gray-400" />
      </div>
      <div className="flex flex-col items-center w-64 gap-4 px-12 py-24 border-l-2 border-teal-600 shadow-2xl rounded-3xl bg-cyloDarker shadow-teal-950">
        <p>USTAL LICZBE PYTAŃ</p>
        <FaQuestionCircle size={30} className="text-gray-400" />
      </div>
      <div className="flex flex-col items-center w-64 gap-4 px-12 py-24 border-l-2 shadow-2xl border-amber-500 rounded-3xl bg-cyloDarker shadow-amber-900">
        <p>ROZWIĄŻ QUIZ</p>
        <FaPlayCircle size={30} className="text-gray-400" />
      </div>
    </div>
  );
};

export default QuizOptions;
