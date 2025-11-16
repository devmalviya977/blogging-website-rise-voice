import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [stories, setStories] = useState([]); // All stories fetched from the API
  const [currentPage, setCurrentPage] = useState(0); // Current page index (batch of stories)
  const [pageSize] = useState(5); // Number of stories per page
  const navigate = useNavigate();
  const url = "http://localhost:80";

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await axios.get(`${url}/api/stories`);
        setStories(response.data);
      } catch (error) {
        console.error("Failed to fetch stories:", error);
      }
    };

    fetchStories();
  }, []);

  // Function to handle the story selection
  const handleStorySelect = (storyId) => {
    navigate(`/stories/${storyId}`);
  };

  // Calculate the stories to display based on the current page
  const paginatedStories = stories.slice(0, (currentPage + 1) * pageSize);

  // Check if there are more stories to show
  const hasMoreStories = paginatedStories.length < stories.length;

  return (
    <div className="p-6 rounded-lg border-2 border-black">
      <h2 className="text-xl font-semibold mb-6">Case Stories</h2>
      {/* Navigate to the Create Story page */}
      <button
        className="w-full mb-4 font-bold py-2 border-2 border-dashed border-black text-black hover:bg-red-950 hover:border-white hover:text-white rounded-lg"
        onClick={() => navigate("/create-story")}
      >
        Create Story
      </button>
      <hr />
      <div className="gap-5 flex flex-col">
        {paginatedStories.map((story) => (
          <div
            key={story._id}
            className="border-2 border-black bg-white rounded-lg items-center text-center hover:bg-gray-300 transition"
          >
            <button
              className="w-full mb-2 py-2 text-center rounded-lg items-center"
              onClick={() => handleStorySelect(story._id)}
            >
              {story.title}
            </button>
          </div>
        ))}
        <div className="flex justify-between mt-4">
          {/* Show "More" button if there are more stories to load */}
          {hasMoreStories && (
            <button
              className="w-full font-bold py-2 border-2 border-dashed border-black text-black hover:bg-red-950 hover:border-white hover:text-white rounded-lg"
              onClick={() => setCurrentPage((prevPage) => prevPage + 1)}
            >
              More
            </button>
          )}
          {/* Show "Less" button if we are past the first page */}
          {currentPage > 0 && (
            <button
              className="w-full font-bold py-2 border-2 border-dashed border-black text-black hover:bg-red-950 hover:border-white hover:text-white rounded-lg"
              onClick={() => setCurrentPage((prevPage) => prevPage - 1)}
            >
              Less
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
