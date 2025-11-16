import React from 'react';
import Sidebar from '../components/Sidebar';

const SideBarPage = () => {
  return (
    <div className="w-full h-full bg-[#f5e7d6] flex flex-col">
      {/* Heading */}
      <h1 className="text-center text-2xl sm:text-4xl font-bold text-gray-800 mt-6 px-4">
        Your Story Isn't Just Yours – It's the Spark That Can Change Lives.
      </h1>

      {/* Sidebar Container */}
      <div className=" w-full px-6 py-8 flex items-center justify-center">
        <div className="bg-white shadow-md rounded-lg w-full max-w-md p-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default SideBarPage;
