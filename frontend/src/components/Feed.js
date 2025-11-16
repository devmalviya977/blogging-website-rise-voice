import React, { useEffect, useState } from "react";
import QuoraBox from "./QuoraBox";
import Post from "./Post";
import axios from "axios";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;
  const url = "http://localhost:80"

  // Fetch posts from the API
  useEffect(() => {
    axios
      .get(`${url}/api/questions`)
      .then((res) => {
        // Sort posts based on the number of comments (descending order)
        const sortedPosts = res.data.sort(
          (a, b) => (b?.allAnswers?.length || 0) - (a?.allAnswers?.length || 0)
        );
        setPosts(sortedPosts);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  // Calculate the current posts to display based on the page
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  // Total number of pages
  const totalPages = Math.ceil(posts.length / postsPerPage);

  // Helper for generating page numbers
  const visiblePageButtons = () => {
    const maxVisiblePages = 5;
    const halfMax = Math.floor(maxVisiblePages / 2);

    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= halfMax + 1) {
      return Array.from({ length: maxVisiblePages }, (_, i) => i + 1);
    }

    if (currentPage > totalPages - halfMax) {
      return Array.from({ length: maxVisiblePages }, (_, i) => totalPages - maxVisiblePages + i + 1);
    }

    return Array.from({ length: maxVisiblePages }, (_, i) => currentPage - halfMax + i);
  };

  // Handlers for navigation
  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="feed mx-auto max-w-3xl gap-10 rounded-xl">
      <QuoraBox className="" />

      {/* Display current posts */}
      {currentPosts.map((post, index) => (
        <Post
          key={index}
          post={post}
          className="p-4 mb-4 bg-gray-100 rounded-lg shadow hover:shadow-md transition-shadow duration-200"
        />
      ))}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination flex justify-center gap-2 mt-6 items-center">
          {/* Previous Arrow */}
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className={`py-1 px-3 rounded-lg ${
              currentPage === 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-gray-200 text-gray-700"
            }`}
          >
            &lt;
          </button>

          {/* Page Buttons */}
          {visiblePageButtons().map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => handlePageChange(pageNumber)}
              className={`py-1 px-3 rounded-lg ${
                currentPage === pageNumber ? "bg-yellow-800 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {pageNumber}
            </button>
          ))}

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`py-1 px-3 rounded-lg ${
              currentPage === totalPages ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-gray-200 text-gray-700"
            }`}
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
}

export default Feed;
