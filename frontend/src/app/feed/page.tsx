"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Heart, Share2, MessageCircle, Bookmark } from "lucide-react";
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

  if (loading) return <div className="flex justify-center mt-20 text-gray-500">Loading...</div>;

  return (
    <div className="w-full min-h-screen" style={{backgroundColor: '#fafafa'}}>
      {/* Stories Section */}
      {stories.length > 0 && (
        <div className="max-w-2xl mx-auto px-4 py-4 border-b border-gray-200">
          <div className="flex gap-4 overflow-x-auto pb-2">
            <Link href="/upload" className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">+</span>
              </div>
              <span className="text-xs font-medium text-center truncate w-16">Your story</span>
            </Link>

            {stories.map((story: any) => (
              <Link key={story._id} href={`/profile/${story.author._id}`} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full p-1 border-2 border-pink-500 flex-shrink-0">
                  <img
                    src={story.mediaUrl}
                    alt="story"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="text-xs font-medium text-center truncate w-16">{story.author.username}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Main Feed */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
            <p className="text-gray-500">Start following to see posts</p>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post: any) => (
              <div key={post._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                {/* Post Header */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
                  <Link href={`/profile/${post.author._id}`} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                      {post.author.avatarUrl ? (
                        <img src={post.author.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-bold text-gray-600">
                          {post.author.username[0].toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{post.author.username}</h3>
                      <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</p>
                    </div>
                  </Link>
                  <button className="text-gray-500 hover:text-gray-700">•••</button>
                </div>

                {/* Post Image */}
                {post.type === "photo" && post.mediaUrl && (
                  <div className="w-full bg-black flex items-center justify-center" style={{aspectRatio: '1'}}>
                    <img src={post.mediaUrl} alt="post" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Post Actions */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleLike(post._id)}
                        className="transition-colors duration-150 hover:text-gray-600"
                        style={{color: post.likes?.includes(post.author._id) ? '#e1306c' : '#65676b'}}
                      >
                        <Heart size={24} fill={post.likes?.length ? '#e1306c' : 'none'} />
                      </button>
                      <button className="text-gray-500 hover:text-gray-700 transition-colors duration-150">
                        <MessageCircle size={24} />
                      </button>
                      <button
                        onClick={() => handleShare(post._id)}
                        className="text-gray-500 hover:text-gray-700 transition-colors duration-150"
                      >
                        <Share2 size={24} />
                      </button>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700 transition-colors duration-150">
                      <Bookmark size={24} />
                    </button>
                  </div>
                  <p className="font-semibold text-sm">{post.likes?.length || 0} likes</p>
                </div>

                {/* Post Caption */}
                {post.content && (
                  <div className="px-4 py-3">
                    <p className="text-sm">
                      <span className="font-semibold">{post.author.username}</span>{" "}
                      <span className="text-gray-800">{post.content}</span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
