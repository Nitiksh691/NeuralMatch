"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";
import { Heart, Share2, Settings } from "lucide-react";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (user) {
      api.get(`/posts/user/${user._id}`).then((res) => {
        setPosts(res.data);
      });
    }
  }, [user]);

  if (!user) return <div className="p-8 text-center text-white/50">Please log in.</div>;

  return (
    <div className="max-w-4xl mx-auto w-full p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white/10 overflow-hidden flex-shrink-0 border-4 border-[#050505] shadow-[0_0_40px_rgba(29,78,216,0.3)]">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl font-black text-white/20">
              {user.username[0].toUpperCase()}
            </div>
          )}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <h1 className="text-3xl font-black">{user.username}</h1>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
              <Settings size={16} /> Edit Profile
            </button>
          </div>
          
          <div className="flex justify-center md:justify-start gap-6 mb-4 text-white/70">
            <div><span className="text-white font-bold">{posts.length}</span> posts</div>
            <div><span className="text-white font-bold">{user.followers?.length || 0}</span> followers</div>
            <div><span className="text-white font-bold">{user.following?.length || 0}</span> following</div>
          </div>
          
          <p className="text-white/80 max-w-md">
            {user.bio || "No bio yet. Update your profile to add one."}
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {posts.map((post: any) => (
          <div key={post._id} className="glass-strong rounded-2xl overflow-hidden aspect-square relative group">
            {post.type === "photo" && post.mediaUrl ? (
              <img src={post.mediaUrl} alt="Post" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full p-4 flex items-center justify-center text-center bg-gradient-to-br from-blue-900/40 to-purple-900/40">
                <p className="text-sm line-clamp-4">{post.content}</p>
              </div>
            )}
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
              <div className="flex items-center gap-2 font-bold"><Heart size={20} className="fill-white" /> {post.likes?.length || 0}</div>
              <div className="flex items-center gap-2 font-bold"><Share2 size={20} className="fill-white" /> {post.shares || 0}</div>
            </div>
          </div>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="text-center text-white/30 py-20 border border-white/5 border-dashed rounded-3xl">
          No posts yet
        </div>
      )}
    </div>
  );
}
