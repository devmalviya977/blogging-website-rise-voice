import React, { useState } from "react";
import heroImg from "../Assets/heroImg.png";
import hammericon from "../Assets/Hammer.png";
import { Modal } from "react-responsive-modal";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Avatar, Input } from "@mui/material";
import { selectUser } from "../feature/userSlice";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import { PeopleAltOutlined, ExpandMore } from "@mui/icons-material";

const JusticeForAll = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState("");
  const [question, setQuestion] = useState("");
  const user = useSelector(selectUser);
  const Close = <CloseIcon />;
  const url = "http://localhost:80";

  const handleSubmit = async () => {
    if (question !== "") {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const body = {
        questionName: question,
        questionUrl: inputUrl,
        user: user,
      };
      await axios
        .post(`${url}/api/questions`, body, config)
        .then((res) => {
          alert(res.data.message);
          window.location.href = "/";
        })
        .catch(() => {
          alert("Error in adding question");
        });
    }
  };

  return (
    <div className="bg-[#f5e7d6] px-4 sm:px-8 lg:px-24 py-8 sm:py-12 lg:py-16 flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-12">
      {/* TEXT SECTION */}
      <div className="w-full lg:w-2/3 flex flex-col lg:pr-8 text-center lg:text-left">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[6rem] font-bold text-gray-800 leading-snug">
          Justice for All:{" "}
          <span className="text-red-950">Equal Rights for All</span>
        </h1>

        {/* IMAGE SECTION (Mobile Only) */}
        <div className="w-full lg:hidden mt-5 md:w-auto flex items-center justify-center">
          <img
            src={heroImg}
            alt="magnifying glass icon"
            className="h-40 sm:h-60 md:h-72 lg:h-[20rem] xl:h-[24rem] w-auto object-contain"
          />
        </div>

        {/* Subtext and Icon Section */}
        <div className="flex-col hidden md:flex lg:flex-row my-6 lg:my-8 items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-6">
          {/* Subtext */}
          <div className="flex flex-col">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed">
              Breaking the Chains of Bias:{" "}
              <span className="font-bold">Man Deserve Equal Justice</span>
            </p>
            {/* Highlighted Text */}
            <div className="mt-4">
              <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-black">
                BUT
              </span>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mt-2 leading-relaxed">
                In the fight for justice, the common man often loses to money.
              </p>
            </div>
          </div>

          {/* Hammer Icon */}
          <div className="flex items-center justify-center">
            <img
              src={hammericon}
              alt="hammer icon"
              className="h-16 sm:h-20 md:h-24 lg:h-32 w-auto"
            />
          </div>
        </div>

        {/* Button for Mobile and Tablet Only */}
        <div className=" block lg:hidden  mt-10 lg:mt-0 ">
          <button
            className="bg-red-950 text-white text-sm sm:text-base font-semibold px-4 py-2 rounded shadow hover:bg-red-800 transition"
            onClick={() => navigate("/case-stories")} // Navigate to case stories
          >
            See Case Stories
          </button>

          <button
            className="bg-blue-950 ml-5 text-white text-sm sm:text-base font-semibold px-4 py-2 rounded shadow hover:bg-blue-800 transition"
            onClick={() => setIsModalOpen(true)} // Navigate to ask question page
          >
            Ask Question
          </button>
        </div>

        
      </div>

      {/* IMAGE SECTION (Desktop Only) */}
      <div className="w-full hidden lg:flex md:w-auto items-center justify-center">
        <img
          src={heroImg}
          alt="magnifying glass icon"
          className="h-40 sm:h-60 md:h-72 lg:h-[20rem] xl:h-[24rem] w-auto object-contain"
        />
      </div>
      {/* Modal */}
      <Modal
        open={isModalOpen}
        closeIcon={Close}
        onClose={() => setIsModalOpen(false)}
        closeOnEsc
        center
        closeOnOverlayClick={false}
        styles={{
          overlay: {
            height: "auto",
          },
        }}
      >
        <div className="border-b  border-gray-300 mb-4 pb-2">
          <h5 className="text-gray-500 text-lg font-medium cursor-pointer hover:text-red-500">
            Add Question
          </h5>
        </div>
        <div className="flex items-center mt-6 space-x-3">
          <Avatar src={user?.photo} className="cursor-pointer" />
          <div className="flex items-center space-x-2 bg-gray-200 px-3 py-1 rounded-full text-gray-600 cursor-pointer">
            <PeopleAltOutlined />
            <p>Public</p>
            <ExpandMore />
          </div>
        </div>
        <div className="flex flex-col mt-6">
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            type="text"
            placeholder="Start your question with 'What', 'How', 'Why', etc."
            className="mb-3"
          />
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="p-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-black mb-3"
            placeholder="Image Link :optional"
          />
          {inputUrl && (
            <img src={inputUrl} alt="display" className="h-40 object-contain" />
          )}
        </div>
        <div className="flex flex-col-reverse items-center mt-4">
          <button
            className="text-gray-500 font-medium hover:text-red-500 p-2 rounded cursor-pointer"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-black text-white font-bold py-2 px-6 rounded hover:bg-gray-200 hover:text-black"
          >
            Add Question
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default JusticeForAll;
