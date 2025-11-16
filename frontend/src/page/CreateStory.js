import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateStory = () => {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    content: "",
    imageUrl: "",
  });

 
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();
  const url = "http://localhost:80";
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${url}/api/stories`, formData);
      setStatusMessage("Story submitted successfully!");
      navigate("/");
      console.log(response.data);
    } catch (error) {
      setStatusMessage("Error submitting story. Please try again.");
      console.error("Error submitting story:", error);
    }
  };

  return (
    <div className="bg-[#d7c3a3] min-h-screen flex items-center justify-center">
      <div className=" border-black border-2 p-8 rounded-md shadow-lg w-[400px]">
        <h1 className="text-2xl font-bold text-center mb-6">WRITE YOUR STORY & RAISE OUR VOICE!</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block font-semibold mb-1" htmlFor="title">Story Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Text"
              className="w-full p-2 border rounded"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1" htmlFor="subtitle">Story Subtitle</label>
            <input
              type="text"
              id="subtitle"
              name="subtitle"
              placeholder="Text"
              className="w-full p-2 border rounded"
              value={formData.subtitle}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1" htmlFor="content">Your Story</label>
            <textarea
              id="content"
              name="content"
              placeholder="Write Your Story Here..."
              className="w-full p-2 border rounded"
              rows="6"
              value={formData.content}
              onChange={handleChange}
              required
            />
          </div>
          {/* <div className="mb-4">
            <label className="block font-semibold mb-1" htmlFor="imageUrl">Image URL</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              placeholder="Enter Image URL"
              className="w-full p-2 border rounded"
              value={formData.imageUrl}
              onChange={handleChange}
            />
            {formData.imageUrl && (
              <img
                src={formData.imageUrl}
                alt="Preview"
                className="mt-4 w-full h-40 object-cover rounded"
              />
            )}
          </div> */}
          <button
            type="submit"
            className="w-full py-2 bg-black text-white font-bold rounded hover:bg-gray-800 transition"
          >
            Submit
          </button>
        </form>
        {statusMessage && <p className="mt-4 text-center">{statusMessage}</p>}
      </div>
    </div>
  );
};

export default CreateStory;
