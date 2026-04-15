import React, { useState } from "react";
import { ArrowLeft, SendHorizonal, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import moment from "moment";

const PostDetails = () => {
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleAddComment = () => {}

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading...
      </div>
    );
  }
  
  if (!post) return <p className="text-center text-gray-400">Post not found</p>
  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <div className="sticky top-0 z-10 bg-[#182034] px-4 py-3 flex items-center gap-3 shadow-md">
        <ArrowLeft
          onClick={() => navigate(-1)}
          className="w-6 h-6 cursor-pointer hover:text-blue-400 transition"
        />
        <h1 className="text-lg font-semibold ml-20">Post Details</h1>
      </div>

      {/* Post details content */}
      <div className="max-w-2xl mx-auto p-4 space-y-4">
        <div className="bg-[#182034] p-4 rounded-xl shadow-lg space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={post.user?.profile_picture || ""}
              className="w-10 h-10 rounded-full border border-gray-600"
            />
            <div>
              <p className="font-semibold">{post.user?.full_name || ""}</p>
              <span className="text-sm text-gray-400">
                @{post.user?.username || ""} *{" "}
                {moment(post.createdAt).fromNow()}
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-200 whitespace-pre-line">
          {post.content || ""}
        </p>
        {post.image_urls.length > 0 && (
          <div
            className={`grid gap-2 ${post.image_urls.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
          >
            {post.image_urls.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Post ${index + 1}`}
                className="w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}
      </div>

      {/* Comments section */}
      <div className="bg-[#182034] rounded-xl shadow-lg p-4">
        <h2 className="text-lg font-semibold mb-3"> Comments</h2>
        {!post.comments ||
          (post.comments.length === 0 && (
            <p className="text-gray-400">
              No comments yet. Be the first to comment!
            </p>
          ))}

        <div className="space-y-4">
          {post.comments.map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-[#0f172a] p-2 rounded-lg"
            >
              <img
                src={c.user?.profile_picture || ""}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold">
                  {c.user?.full_name || ""}
                  <span className="text-gray-400 text-xs">
                    @{c.user?.username || ""}
                  </span>
                </p>
                <p className="text-gray-200 text-sm">
                  {" "}
                  {c.text || ""}
                  <span className="text-gray-500 text-xs">
                    {moment(c.createdAt).fromNow()}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Add comment form */}
        <form
          onSubmit={handleAddComment}
          className="mt-4 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 bg-[#0f172a] text-white rounded-lg px-3 py-2 focus:outline-none border border-gray-600"
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-linear-to-r from-blue-600 to-purple-700 text-white px-3 py-2 rounded-xl flex items-center gap-1 hover:opacity-90 transition
            disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ): (
              <SendHorizonal className="w-5 h-5" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostDetails;
