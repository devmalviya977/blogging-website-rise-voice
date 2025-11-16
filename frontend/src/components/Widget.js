import React from "react";
import WidgetContent from "./WidgetContent";

function Widget() {
  return (
    <div className=" bg-white shadow-md rounded-lg w-full sm:w-80 p-4">
      {/* Header Section */}
      <div className=" border-b pb-2 mb-4">
        <h5 className="text-lg font-semibold text-gray-800">Space to Follow</h5>
      </div>

      {/* Contents Section */}
      <div className=" space-y-4">
        <WidgetContent />
      </div>
    </div>
  );
}

export default Widget;
