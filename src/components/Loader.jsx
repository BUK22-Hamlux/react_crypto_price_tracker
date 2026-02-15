import React from "react";

function Loader() {
  return (
    <div className="fixed flex justify-center items-center inset-0 h-screen z-50 bg-slate-800/50">
      <div className="rounded-full animate-spin border-t border-t-blue-500">
        <div className="size-10"></div>
      </div>
    </div>
  );
}

export default Loader;
