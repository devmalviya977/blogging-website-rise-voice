import React, { useEffect, useState } from "react";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import ReactTimeAgo from "react-time-ago";
import axios from "axios";
import ReactHtmlParser from "html-react-parser";
import { useDispatch, useSelector } from "react-redux";
import { Avatar } from "@mui/material";
import like from "../Assets/like.png";
import liked from "../Assets/liked.png";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { login, selectUser } from "../feature/userSlice";
import { auth } from "../firebase";

function LastSeen({ date }) {
  return (
    <div>
      <ReactTimeAgo date={date} locale="en-US" timeStyle="round" />
    </div>
  );
}

function Post({ post }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [showAllAnswers] = useState(false);
  const [visibleAnswer, setVisibleAnswer] = useState(1);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [likes, setLikes] = useState(post.likes || 0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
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

  useEffect(() => {
    if (user && post.likedUsers) {
      setHasLiked(!!post.likedUsers[user.uid]);
    }
  }, [user, post.likedUsers]);

  const handleLike = async () => {
    if (!user) {
      alert("You need to be logged in to like posts.");
      return;
    }

    try {
      const response = await axios.put(
        `${url}/api/questions/like/${post._id}`,
        { userId: user.uid }
      );
      setLikes(response.data.likes);
      setHasLiked(!hasLiked);
    } catch (error) {
      console.error("Error updating like status", error);
    }
  };

  const handleQuill = (value) => {
    setAnswer(value);
  };

  const handleSubmit = async () => {
    if (post?._id && answer.trim() !== "") {
      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
          },
        };
        const body = {
          answer: answer,
          questionId: post?._id,
          user: user,
        };
        const response = await axios.post(
          `${url}/api/answers`,
          body,
          config
        );
        console.log(response.data);
        alert("Answer added successfully!");
        setIsModalOpen(false);
        setAnswer(""); // Clear the answer field
        window.location.reload(); // Refresh the page to fetch updated answers
      } catch (error) {
        console.error("Error adding the answer:", error);
        alert("Failed to add the answer. Please try again.");
      }
    } else {
      alert("Please enter an answer before submitting.");
    }
  };

  const moreComment = () => {
    setVisibleAnswer((prev) => prev + 2); // Increases by 2 each time
  };

  const lessComment = () => {
    setVisibleAnswer(1); // Resets to only 1 visible comment
  };
 

  const toggleDescription = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleAddCommentClick = () => {
    if (!user) {
      alert("You are not logged in. Please log in first.");
      navigate("/login", { state: { from: "/" } });
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 border-2 border-x border-black">
      {/* Post Info */}
      <div className="flex items-center gap-4 mb-4">
        <Avatar
          src={post?.user?.photo || ""}
          className="w-12 h-12 border-2 border-black"
        />
        <div>
          <h4 className="font-semibold">
            {post?.user?.userName || post?.user?.email || "unknown user"}
          </h4>
          <small className="text-sm text-gray-500">
            <LastSeen date={post?.createdAt || new Date()} />
          </small>
        </div>
      </div>

      {/* Post Question */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          {post?.questionName || "Untitled Qustion"}
        </h2>
        <p className="text-sm">
          {isExpanded
            ? post?.questionDes
            : `${post?.questionDes?.slice(0, 160)}...`}
        </p>
        {post?.questionDes?.length > 100 && (
          <button onClick={toggleDescription} className="text-blue-500 text-[14px] md:text-base">
            {isExpanded ? "Read Less" : "Read More"}
          </button>
        )}
      </div>

      {/* Post Image */}
      {post.questionUrl && (
        <img
          src={post.questionUrl}
          alt="Question related"
          className="w-full rounded-lg"
        />
      )}

      {/* Post Footer */}
      <div className=" md:mt-4 flex  items-end justify-between p-2">
        {/* Left Section: Like button and count */}
        <div className="flex flex-col   md:gap-3">
          {/* Like Button */}
          <button onClick={handleLike} className="flex items-center">
            {hasLiked ? (
              <img className="w-6 md:w-10" src={liked} alt="liked" />
            ) : (
              <img className="w-6 md:w-10" src={like} alt="like" />
            )}
          </button>

          {/* Like count and comment count */}
          <div className="flex gap-2 items-center">
            <p className="text-[10px] md:text-base font-black ml-2">{likes}</p>
            <span>,</span>
            <p className="text-[10px] md:text-base font-bold ">
              {post?.allAnswers?.length || 0} Comment(s)
            </p>
          </div>
        </div>

        {/* Right Section: Add Comment Button */}
        <button
          onClick={handleAddCommentClick}
          className="bg-[#f5e7d6] text-[10px] md:text-base font-semibold border-2 border-black text-black py-1 px-2 rounded-lg"
        >
          Add Comment
        </button>
      </div>

      {/* Post Answers */}
      <div className="mt-2 border-t border-gray-300 pt-4">
        {post?.allAnswers && post?.allAnswers.length > 0 ? (
          showAllAnswers ? (
            post.allAnswers.map((_a) => (
              <div
                key={_a?._id}
                className="flex flex-col gap-4 p-4 border-t border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <Avatar src={_a?.user?.photo || ""} className="w-4 h-4" />
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold">
                      {_a?.user?.userName || "Anonymous"}
                    </p>
                    <span className="text-xs text-gray-500">
                      <LastSeen date={_a?.createdAt} />
                    </span>
                  </div>
                </div>
                <div className="mt-2 text-gray-700">
                  {ReactHtmlParser(_a?.answer || "")}
                </div>
              </div>
            ))
          ) : (
            post.allAnswers.slice(0, visibleAnswer).map((_a) => (
              <div
                key={_a?._id}
                className="flex flex-col gap-4 p-4 border-t border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <Avatar src={_a?.user?.photo || ""} className="w-2 h-2" />
                  <div className="flex flex-col">
                    <p className="text-[13px] text-xs font-semibold">
                      {_a?.user?.userName || _a?.user?.email || "Anonymous"}
                    </p>
                    <span className="text-xs text-gray-500 text-[10px] ">
                      <LastSeen date={_a?.createdAt} />
                    </span>
                  </div>
                </div>
                <div className="mt-2 text-[14px] text-base font-medium text-gray-700">
                  {ReactHtmlParser(_a?.answer || "")}
                </div>
              </div>
            ))
          )
        ) : (
          <p className="text-sm text-gray-500">No Comments yet.</p>
        )}
        <button
          className="p-2 mr-5 text-[12px] md:text-sm underline text-blue-600"
          onClick={moreComment}
        >
          show more
        </button>
        <button
          className="p-2 underline text-[12px]  md:text-sm text-blue-600"
          onClick={lessComment}
        >
          show less
        </button>
      </div>

      {/* Answer Modal */}
      <Modal
        open={isModalOpen}
        closeIcon={<CloseIcon />}
        onClose={() => setIsModalOpen(false)}
        center
        classNames={{
          modal: "rounded-lg shadow-lg",
        }}
      >
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Add Your Answer</h2>
          <ReactQuill
            value={answer}
            onChange={handleQuill}
            placeholder="Write your answer here..."
          />
          <button
            onClick={handleSubmit}
            className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg"
          >
            Submit
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Post;
