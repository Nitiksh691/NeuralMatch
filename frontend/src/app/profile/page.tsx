"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";
import { Heart, MessageCircle, Edit2 } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.get(`/posts/user/${user._id}`).then((res) => {
        setPosts(res.data);
        setLoading(false);
      });
    }
  }, [user]);

  if (!user) return <div className="p-8 text-center text-gray-500">Please log in.</div>;

  return (
    <div className="w-full min-h-screen" style={{backgroundColor: '#fafafa'}}>
      {/* Profile Header */}
      <div className="max-w-4xl mx-auto px-4 py-8 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="w-40 h-40 rounded-full bg-gray-200 border-4 border-gray-300 overflow-hidden flex items-center justify-center">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="profile" className="w-full h-full object-cover" />
              ) : (
                <div className="text-6xl font-bold text-gray-500">{user.username[0].toUpperCase()}</div>
              )}
            </div>
          </div>

          {/* Profile Info */}
          <div className="md:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4">
              <h1 className="text-2xl font-light">{user.username}</h1>
              <Link href="/settings" className="text-gray-600 hover:text-gray-800 transition-colors">
                <Edit2 size={20} />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-12 mb-6">
              <div>
                <p className="font-semibold text-lg">{posts.length}</p>
                <p className="text-gray-500 text-sm">posts</p>
              </div>
              <div>
                <p className="font-semibold text-lg">{user.followers?.length || 0}</p>
                <p className="text-gray-500 text-sm">followers</p>
              </div>
              <div>
                <p className="font-semibold text-lg">{user.following?.length || 0}</p>
                <p className="text-gray-500 text-sm">following</p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="font-semibold">{user.username}</p>
              <p className="text-gray-600 text-sm mt-1">{user.bio || "No bio yet"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex gap-12 mb-8 border-t border-gray-200 pt-4">
          <button className="font-semibold text-sm border-t-2 border-gray-800 pt-4 -mt-4">POSTS</button>
          <button className="text-gray-500 text-sm">SAVED</button>
          <button className="text-gray-500 text-sm">TAGGED</button>
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-5xl mb-4">📷</div>
            <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
            <p className="text-gray-500">Share your first post</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {posts.map((post: any) => (
              <Link key={post._id} href={`/post/${post._id}`} className="aspect-square bg-gray-200 overflow-hidden group cursor-pointer relative">
                {post.type === "photo" && post.mediaUrl ? (
                  <img
                    src={post.mediaUrl}
                    alt="post"
                    className="w-full h-full object-cover group-hover:opacity-75 transition-opacity duration-200"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                    <span className="text-2xl">{post.content?.substring(0, 1)}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center gap-4">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <Heart size={20} fill="white" />
                    <span className="font-semibold">{post.likes?.length || 0}</span>
                  </div>
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <MessageCircle size={20} fill="white" />
                    <span className="font-semibold">{post.comments?.length || 0}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
