import { useEffect, useState } from "react";
import { X, BadgeCheck } from "lucide-react";

const StoryPlayer = () => {
  const handleClose = () => {
    setViewStory(null);
  };

  const renderContent = ({ viewStory, setViewStory }) => {
    switch (viewStory.media_type) {
      case "text":
        return (
          <div className="w-full h-full flex items-center justify-center p-8 text-white text-2xl text-center">
            {viewStory.content}
          </div>
        );
      case "image":
        return (
          <img
            src={viewStory.media_url}
            className="max-w-full max-h-screen object-contain"
          />
        );
      case "video":
        return (
          <video
            src={viewStory.media_url}
            className=" max-h-screen"
            onEnded={() => setViewStory(null)}
            controls
            autoPlay
          />
        );
      default:
        return null;
    }
  };

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer, progressInterval;

    if (viewStory && viewStory.media_type !== "video") {
        setProgress(0);
        const duration = 10000;
        const setTime = 100
        let elapsed = 0;
        progressInterval = setInterval(() => {
          elapsed += setTime;
          setProgress((elapsed / duration) * 100);
        }, duration)
    }
    return () => {
        clearTimeout(timer);
        clearInterval(progressInterval);
    }
  }, [viewStory, setViewStory]);
  return (
    <div
      className="fixed inset-0 h-screen bg-black opacity-90 flex items-center justify-center"
      style={{
        backgroundColor:
          viewStory.media_type === "text"
            ? viewStory.background_color
            : "#000000",
      }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-700">
        <div
          className="h-full bg-white transition duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div
        className="absolute top-4 left-24 flex items-center space-x-3 p-2 px-4 sm:p-4 sm:px-4
      backdrop-blur-2xl rounded bg-black/50"
      >
        <img
          src={viewStory.user.profile_picture}
          className="size-7 sm:size-8 rounded-full object-cover border border-white"
        />
        <div className="text-white font-medium flex items-center gap-1.5">
          <span>{viewStory.user.full_name}</span>
          <BadgeCheck size={18} />
        </div>
      </div>
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 text-white text-3xl font-bold focus:outline-none"
      >
        <X className="w-8 h-8 hover:scale-110 transition cursor-pointer" />
      </button>
      <div className="max-w-[90vw] max-h-[90vh] flex items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
};

export default StoryPlayer;
