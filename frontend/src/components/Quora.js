import React from "react";
import Feed from "./Feed";
import Sidebar from "./Sidebar";
import Widget from "./Widget";

function Quora() {
  return (
    <div className="bg-[#f5e7d6]">
      {/* Main content area */}
      <div className="flex flex-col justify-center lg:flex-row gap-2 p-4">
        {/* Sidebar */}
        <div className="lg:w-1/5 hidden lg:block  p-4 rounded-lg ">
          <Sidebar />
        </div>
        
        {/* Feed */}
        <div className="lg:w-1/2  p-4 rounded-lg ">
          <Feed />
        </div>
        
        {/* Widget */}
        <div className="lg:w-1/4  p-4 rounded-lg ">
          <Widget />
        </div>
      </div>
    </div>
  );
}

export default Quora;
