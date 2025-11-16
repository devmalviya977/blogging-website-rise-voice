import React from "react";

function WidgetContent() {
  return (
    <div className="flex items-center p-4 bg-white rounded-lg shadow-md space-x-4">
      {/* Image Section */}
      <img
        src="https://www.google.com/imgres?q=justice%20free%20img&imgurl=https%3A%2F%2Fcdn.pixabay.com%2Fphoto%2F2014%2F09%2F17%2F22%2F39%2Fscales-of-justice-450203_640.png&imgrefurl=https%3A%2F%2Fpixabay.com%2Fimages%2Fsearch%2Fjustice%2F&docid=xK8qlt9VJLkU1M&tbnid=8mvzziy3cNFcwM&vet=12ahUKEwixuZbd6sqKAxXga_UHHd3UAXIQM3oECGkQAA..i&w=640&h=640&hcb=2&ved=2ahUKEwixuZbd6sqKAxXga_UHHd3UAXIQM3oECGkQAA"
        alt="Mobile App Programmer"
        className="h-16 w-16 rounded-full object-cover"
      />

      {/* Content Section */}
      <div>
        <h5 className="text-lg font-semibold text-gray-800">
          Mobile App Programmer
        </h5>
        <p className="text-sm text-gray-600">
          The best Mobile App Development Company
        </p>
      </div>
    </div>
  );
}

export default WidgetContent;
