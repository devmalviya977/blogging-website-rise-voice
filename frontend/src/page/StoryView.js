import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { getAuth } from "firebase/auth";

const StoryView = () => {
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSupportLoading, setIsSupportLoading] = useState(false);
  const [hasSupported, setHasSupported] = useState(false);

  const { storyId } = useParams();
  const auth = getAuth();
  const user = auth.currentUser;
  const url = "http://localhost:80";

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const response = await axios.get(
          `${url}/api/stories/${storyId}`
        );
        setStory(response.data);

        if (user) {
          // Check if the user has already supported this story
          const supportResponse = await axios.get(
            `${url}/api/stories/${storyId}/hasSupported`,
            {
              params: { uid: user.uid },
            }
          );
          setHasSupported(supportResponse.data.hasSupported);
        }

        setLoading(false);
      } catch (error) {
        setError("Failed to load the story.");
        setLoading(false);
        console.error("Error fetching story:", error);
      }
    };

    fetchStory();
  }, [storyId, user]);

  const handleSupportClick = async () => {
    if (!user) {
      alert("You need to be logged in to support a story.");
      return;
    }
    if (isSupportLoading || hasSupported) return;

    setIsSupportLoading(true);

    try {
      const response = await axios.put(
        `${url}/api/stories/${storyId}/support`,
        { uid: user.uid }
      );

      setStory((prevStory) => ({
        ...prevStory,
        support: response.data.support,
      }));

      setHasSupported(true);
    } catch (error) {
      console.error("Error updating support count:", error);
    } finally {
      setIsSupportLoading(false);
    }
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-2 text-center">{story.title}</h1>
      <h2 className="text-2xl text-gray-600 mb-4 text-center">{story.subtitle}</h2>

      {story.imagelink && (
        <img
          src={`/${story.imagelink}`}
          alt={story.title}
          className="w-full max-w-md mb-4 rounded-md shadow-md"
        />
      )}

      <p className="text-gray-700 text-justify leading-7 mb-6 max-w-2xl">
        {story.content}
      </p>

      <div className="flex flex-col items-center">
        <button
          onClick={handleSupportClick}
          className={`px-6 py-2 text-lg font-semibold rounded-md text-white shadow-md transition-all 
            ${
              isSupportLoading || hasSupported
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
          disabled={isSupportLoading || hasSupported}
        >
          {isSupportLoading
            ? "Supporting..."
            : hasSupported
            ? "You have supported this"
            : "Support"}
        </button>
        <span className="mt-2 text-lg font-medium">{`Supports: ${story.support}`}</span>
      </div>
    </div>
  );
};

export default StoryView;
