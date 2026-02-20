import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[999] overflow-hidden pointer-events-none">

      {/* Center White Line */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[3px] bg-white animate-lineVertical z-20" />

      {/* Left Black Panel */}
      <div className="absolute top-0 left-0 h-full w-1/2 bg-black animate-panelLeft z-10" />

      {/* Right Black Panel */}
      <div className="absolute top-0 right-0 h-full w-1/2 bg-black animate-panelRight z-10" />

    </div>
  );
};

export default Loader;
