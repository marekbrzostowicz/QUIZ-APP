import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="flex items-center justify-center space-x-2">
        <span className="sr-only">Ładowanie...</span>
        <div
          className="w-3 h-3 rounded-full bg-fuchsia-500 animate-bounce"
          style={{ animationDelay: "0ms" }}
        ></div>
        <div
          className="w-3 h-3 rounded-full bg-amber-500 animate-bounce"
          style={{ animationDelay: "150ms" }} //
        ></div>
        <div
          className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"
          style={{ animationDelay: "300ms" }}
        ></div>
      </div>
    </div>
  );
};

export default Loading;
