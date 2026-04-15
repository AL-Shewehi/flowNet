import React, { useState } from "react";
import PostCard from "../components/PostCard";
import { useParams } from "react-router-dom";
import sample_cover from "../assets/sample_cover.jpg";
import sample_profile from "../assets/sample_profile.jpg";
import ProfileModal from "../components/ProfileModal";

const Profile = () => {
  const currentUser = {
    _id: "123",
    username: "MyUsername",
    profile_picture: sample_profile,
  };
  const { profileId } = useParams();
  const [user, setUser] = useState({
    _id: "1",
    full_name: "John Doe",
    username: "johndoe",
    profile_picture: sample_profile,
    cover_photo: sample_cover,
    bio: "Hello, I'm John Doe.",
    isFollowed: false,
  });
  const [posts, setPosts] = useState([
    {
      _id: "1",
      content: "Hello, world!",
      image_urls: ["/sample1.jpg", "/sample2.jpg"],
      comments: [],
    },
  ]);
  const [activeTab, setActiveTab] = useState("posts");
  const [showEdit, setShowEdit] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const isMyProfile = !profileId || profileId === currentUser?._id;

  const handleFollowToggle = () => {};
  const toggleBlock = () => {};
  return (
    <div className="relative min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-black overflow-y-scroll p-6">
      <div className="max-w-5xl mx-auto">
        {/* Cover */}
        <div className="relative ">
          <div className="h-56 rounded-3xl bg-linear-to-r from-indigo-600/30 via-purple-600/30 to-pink-600/30 backdrop-blur-xl shadow-2xl overflow-hidden">
            {user.cover_photo && (
              <img
                src={user.cover_photo}
                alt="cover"
                className="w-full h-full object-cover mix-blend-overlay"
              />
            )}
          </div>

          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
            <img
              src={user.profile_picture}
              alt="profile"
              className="w-32 h-32 rounded-full border-4 border-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.8)]"
            />
          </div>
        </div>

        {/* User info */}
        <div className="mt-20 text-center text-white">
          <h1 className="text-2xl font-bold">{user.username}</h1>
          <p className="text-sm text-gray-400 mt-1">{user.bio || "No bio"}</p>
          {isMyProfile ? (
            <button
              className="mt-3 px-4 py-2 bg-purple-600/30 rounded-xl border border-purple-500/30 hover:bg-purple-600/50 text-sm"
              onClick={() => setShowEdit(true)}
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex justify-center gap-3 mt-3">
              <button
                className={`px-6 py-2 rounded-xl text-sm font-medium shadow-lg transition-all ${
                  user.isFollowed
                    ? "bg-linerar-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                    : "bg-linear-to-r from-gray-400 to-teal-500 hover:from-gray-500 hover:to-teal-600 text-white"
                }`}
                onClick={handleFollowToggle}
              >
                {user.isFollowed ? "Unfollow" : "Follow"}
              </button>
              <button
                onClick={toggleBlock}
                className={`px-6 py-2 rounded-xl text-sm font-medium shadow-lg transition-all ${
                  isBlocked
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-purple-600/30 hover:bg-purple-600/50 text-white"
                }`}
              >
                {isBlocked ? "Unblock" : "Block"}
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        {!isBlocked && (
          <>
            <div className="mt-10 flex justify-center gap-6">
              {["posts", "media"].map((tab) => (
                <button
                  key={tab}
                  className={`px-5 py-2 rounded-full text-sm font-medium ${
                    tab === activeTab
                      ? "bg-purple-600 text-white scale-110"
                      : "bg-white/10 text-gray-300 hover:bg-white/20"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Posts */}
            <div className="mt-8 flex flex-col gap-6">
              {activeTab === "posts" &&
                posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={{
                      ...post,
                      user: {
                        _id: user._id,
                        username: user.username,
                        profile_picture: user.profile_picture,
                        full_name: user.full_name,
                      },
                    }}
                    className="w-full max-w-2xl"
                  />
                ))}

              {activeTab === "media" && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {posts.filter((p) =>
                    p.image_urls.map((img, i) => (
                      <img
                        src={img}
                        key={i}
                        className="rounded-xl object-cover shadow-lg hover:scale-150 transition-all w-full h-48"
                      />
                    )),
                  )}
                </div>
              )}
            </div>
          </>
        )}
        {showEdit && <ProfileModal user={user} setShowEdit={setShowEdit} />}
      </div>
    </div>
  );
};

export default Profile;
