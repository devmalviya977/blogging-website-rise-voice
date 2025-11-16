import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import { Avatar, Input } from "@mui/material";
import { Modal } from "react-responsive-modal";
import axios from "axios";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { login, logout, selectUser } from "../feature/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { PeopleAltOutlined, ExpandMore } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import MenuIcon from "@mui/icons-material/Menu";
import CloseMenuIcon from "@mui/icons-material/Close";
import logo from "../Assets/logo.svg";
import profilelogo from "../Assets/profilelogo.png";
import { onAuthStateChanged } from "firebase/auth";

const QuoraHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState("");
  const [question, setQuestion] = useState("");
  const [description, setDescription] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const Close = <CloseIcon />;
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const navigate = useNavigate(); // For navigation
  const url = "http://localhost:80";

  useEffect(() => {
    onAuthStateChanged(auth, (authUser) => {
      if (authUser) {
        dispatch(
          login({
            userName: authUser.displayName,
            photo: authUser.photoURL,
            email: authUser.email,
            uid: authUser.uid,
          })
        );
      }
    });
  }, [dispatch]);

  const handleAskQuestionClick = () => {
    if (!user) {
      alert("You are not logged in, please log in first.");
      navigate("/login", { state: { from: "/" } }); // Redirect to login with return path
    } else {
      setIsModalOpen(true);
    }
  };

  // Handle clicks outside the menu to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = async () => {
    if (question !== "" && description !== "") {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const body = {
        questionName: question,
        questionDes: description,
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

  const handleLogout = () => {
    if (window.confirm("Are you sure to logout?")) {
      signOut(auth)
        .then(() => {
          dispatch(logout());
          console.log("Logged out");
        })
        .catch(() => {
          console.log("Error in logout");
        });
    }
  };

  return (
    <header className="flex justify-between items-center p-4 bg-[#f5e7d6] border-black border-b-4 text-black shadow-md sticky top-0 z-50">
      {/* Logo and Heading */}
      <div className="flex items-center space-x-4">
        <img src={logo} alt="Logo" className="h-12 sm:h-16 object-contain" />
        <div className="font-extrabold text-xl sm:text-2xl md:text-3xl">
          THE VOICE OF <br />
          <span className="text-red-950 font-extrabold text-2xl sm:text-4xl md:text-6xl">
            COMMON MAN
          </span>
        </div>
      </div>

      {/* Hamburger Menu for Mobile */}
      <div className="lg:hidden flex items-center gap-2">
        <Avatar src={user?.photo || profilelogo} className=" flex md:hidden" />
        {menuOpen ? (
          <CloseMenuIcon
            onClick={() => setMenuOpen(false)}
            className="cursor-pointer text-black"
          />
        ) : (
          <MenuIcon
            onClick={() => setMenuOpen(true)}
            className="cursor-pointer text-black"
          />
        )}
      </div>

      {/* Navigation Links */}
      <nav
        ref={menuRef} // Attach the ref to the menu container
        className={`${
          menuOpen ? "block" : "hidden"
        } lg:flex space-x-6 absolute lg:static top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none p-4 lg:p-0`}
      >
        <Link
          to="/"
          className="hover:underline px-3 py-2 rounded-3xl border-2 border-black text-black bg-white"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="hover:underline px-3 py-2 rounded-3xl border-2 border-black text-black bg-white"
        >
          About
        </Link>
        <button
          onClick={handleAskQuestionClick}
          className="hover:underline px-3 py-2 rounded-3xl border-2 border-black text-black bg-white"
        >
          Ask Question
        </button>
        <button className="md:hidden">
          <ExitToAppIcon
            onClick={handleLogout}
            className="cursor-pointer  text-black hover:text-red-500"
          />
        </button>
      </nav>

      {/* User Section */}
      <div className="hidden lg:flex flex-row items-center space-x-4 px-3 py-1 rounded-3xl border-2 border-black text-black bg-white">
        {user ? (
          <>
            <Avatar src={user.photo || profilelogo} />
            <ExitToAppIcon
              onClick={handleLogout}
              className="cursor-pointer text-black hover:text-red-500"
            />
          </>
        ) : (
          <button onClick={() => navigate("/login")} className="px-4 py-2 ">
            Login
          </button>
        )}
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
          <Avatar src={user?.photo || profilelogo} className="cursor-pointer" />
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
            placeholder="Title"
            className="mb-3"
          />
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            type="text"
            placeholder="Description"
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
    </header>
  );
};

export default QuoraHeader;
