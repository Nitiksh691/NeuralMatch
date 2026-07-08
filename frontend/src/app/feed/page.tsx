"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Heart, Share2 } from "lucide-react";
import Link from "next/link";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, storiesRes] = await Promise.all([
          api.get("/posts/feed"),
          api.get("/stories"),
        ]);
        setPosts(postsRes.data);
        setStories(storiesRes.data);
      } catch (err) {
        console.error("Failed to load feed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLike = async (postId: string) => {
    try {
      const res = await api.post(`/posts/${postId}/like`);
      setPosts((prev: any) =>
        prev.map((p: any) => (p._id === postId ? { ...p, likes: res.data.likes } : p))
      );
    } catch (err) {}
  };

  const handleShare = async (postId: string) => {
    try {
      const res = await api.post(`/posts/${postId}/share`);
      setPosts((prev: any) =>
        prev.map((p: any) => (p._id === postId ? { ...p, shares: res.data.shares } : p))
      );
    } catch (err) {}
  };

  if (loading) return <div className="flex justify-center mt-20 text-[#b3b3b3]">Loading feed...</div>;

  return (
    <div className="w-full h-full min-h-screen bg-black">
      {/* Spotify-like top gradient background for the header area */}
      <div className="w-full bg-gradient-to-b from-[#1e3264] to-black px-6 pt-12 pb-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6 tracking-tight">Stories</h2>
          
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {/* Create Story Button */}
            <Link href="/upload" className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
              <div className="w-20 h-20 rounded-full bg-[#181818] border-2 border-transparent flex items-center justify-center group-hover:bg-[#282828] transition-colors">
                <span className="text-3xl text-blue-500">+</span>
              </div>
              <span className="text-sm font-medium text-white">Add Story</span>
            </Link>

            {/* Active Stories */}
            {stories.map((story: any) => (
              <Link key={story._id} href={`/profile/${story.author._id}`} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-blue-500 to-blue-300">
                  <img
                    src={story.mediaUrl}
                    alt="Story"
                    className="w-full h-full rounded-full object-cover border-4 border-black"
                  />
                </div>
                <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                  {story.author.username}
                </span>
              </Link>
            ))}
            {stories.length === 0 && (
              <div className="flex items-center text-[#b3b3b3] text-sm font-medium h-20">
                No active stories right now.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Feed Container */}
      <div className="max-w-3xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Your Feed</h2>
        
        <div className="space-y-8">
          {posts.map((post: any) => (
            <div key={post._id} className="bg-[#181818] hover:bg-[#282828] transition-colors duration-300 rounded-xl p-5 border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <Link href={`/profile/${post.author._id}`}>
                  <div className="w-12 h-12 rounded-full bg-[#282828] overflow-hidden flex items-center justify-center cursor-pointer">
                    {post.author.avatarUrl ? (
                      <img src={post.author.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-lg font-bold text-[#b3b3b3]">{post.author.username[0].toUpperCase()}</span>
                    )}
                  </div>
                </Link>
                <div>
                  <Link href={`/profile/${post.author._id}`}>
                    <h3 className="font-bold text-white text-base hover:underline cursor-pointer">{post.author.username}</h3>
                  </Link>
                  <p className="text-xs text-[#b3b3b3] font-medium">{new Date(post.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {post.type === "photo" && post.mediaUrl && (
                <div className="rounded-lg overflow-hidden mb-4 bg-[#0a0a0a] max-h-[500px] flex justify-center">
                  <img src={post.mediaUrl} alt="Post" className="w-full h-full object-cover max-h-[500px]" />
                </div>
              )}
              
              {post.content && (
                <p className="text-[#b3b3b3] text-base leading-relaxed mb-4 font-medium">{post.content}</p>
              )}

              <div className="flex items-center gap-8 pt-4 border-t border-white/5">
                <button
                  onClick={() => handleLike(post._id)}
                  className="flex items-center gap-2 text-[#b3b3b3] hover:text-white transition-colors group"
                >
                  <Heart size={22} className={post.likes?.length ? "fill-blue-500 text-blue-500 group-hover:text-blue-400 group-hover:fill-blue-400" : ""} />
                  <span className="font-bold">{post.likes?.length || 0}</span>
                </button>
                <button
                  onClick={() => handleShare(post._id)}
                  className="flex items-center gap-2 text-[#b3b3b3] hover:text-white transition-colors"
                >
                  <Share2 size={22} />
                  <span className="font-bold">{post.shares || 0}</span>
                </button>
              </div>
            </div>
          ))}
          {posts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-[#181818] rounded-xl border border-white/5">
              <span className="text-4xl mb-4">✨</span>
              <h3 className="text-xl font-bold text-white mb-2">It's quiet here...</h3>
              <p className="text-[#b3b3b3] font-medium">Follow some people or be the first to share a post!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
