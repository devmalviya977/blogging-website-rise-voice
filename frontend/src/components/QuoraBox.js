import { Avatar } from "@mui/material"; // Updated from @material-ui/core
import React from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../feature/userSlice";

function QuoraBox() {
  const user = useSelector(selectUser);
  console.log(user);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col gap-4 border-black border-2 mb-2">
      {/* User Info Section */}
      <div className="flex items-center gap-4">
        <Avatar src={user?.photo} className="w-12 h-12" />
        <div className="flex flex-col">
        <h3 className="font-semibold text-black text-sm sm:text-base md:text-xl">
          {user?.userName || user?.email}{" "}
        </h3>
        <p className="text-green-700 ">online</p>
      </div>

        <br />
      </div>
      

      {/* Question Prompt */}
      <div className="border-t-2 border-gray-200 pt-4">
        <h5 className="text-gray-900 font-bold text-lg">
          Raising your voice is the first step toward justice !
        </h5>
      </div>
    </div>
  );
}

export default QuoraBox;
