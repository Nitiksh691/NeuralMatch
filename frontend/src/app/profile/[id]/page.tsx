"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Heart, Share2, UserPlus, Check } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useParams } from "next/navigation";

export default function UserProfilePage() {
  const { id } = useParams();
  const currentUser = useAuthStore((state) => state.user);
  
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchUser = async () => {
      try {
        const [userRes, postsRes] = await Promise.all([
          api.get(`/users/${id}`),
          api.get(`/posts/user/${id}`)
        ]);
        setUser(userRes.data);
        setPosts(postsRes.data);
        
        if (currentUser && userRes.data.followers?.includes(currentUser._id)) {
          setIsFollowing(true);
        }
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, currentUser]);

  const toggleFollow = async () => {
    if (!currentUser) return;
    try {
      if (isFollowing) {
        await api.post(`/users/${id}/unfollow`);
        setIsFollowing(false);
        setUser({ ...user, followers: user.followers.filter((f: string) => f !== currentUser._id) });
      } else {
        await api.post(`/users/${id}/follow`);
        setIsFollowing(true);
        setUser({ ...user, followers: [...user.followers, currentUser._id] });
      }
    } catch (err) {
      console.error("Follow error", err);
    }
  };

  if (loading) return <div className="p-8 text-center text-[#b3b3b3]">Loading profile...</div>;
  if (!user) return <div className="p-8 text-center text-[#b3b3b3]">User not found.</div>;

  const isOwnProfile = currentUser?._id === id;

  return (
    <div className="max-w-4xl mx-auto w-full p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-[#181818] overflow-hidden flex-shrink-0 border border-white/5">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl font-black text-[#b3b3b3]">
              {user.username[0].toUpperCase()}
            </div>
          )}
        </div>
        
        <div className="flex-1 text-center md:text-left pt-4">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
            <h1 className="text-3xl font-black text-white">{user.username}</h1>
            
            {!isOwnProfile && currentUser && (
              <button 
                onClick={toggleFollow}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-colors flex items-center gap-2 ${
                  isFollowing ? "bg-[#181818] hover:bg-[#282828] text-white border border-white/20" : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
              >
                {isFollowing ? <><Check size={16} /> Following</> : <><UserPlus size={16} /> Follow</>}
              </button>
            )}
          </div>
          
          <div className="flex justify-center md:justify-start gap-8 mb-6 text-[#b3b3b3]">
            <div><span className="text-white font-bold">{posts.length}</span> posts</div>
            <div><span className="text-white font-bold">{user.followers?.length || 0}</span> followers</div>
            <div><span className="text-white font-bold">{user.following?.length || 0}</span> following</div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="border-t border-white/10 pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {posts.map((post: any) => (
            <div key={post._id} className="bg-[#181818] rounded-xl overflow-hidden aspect-square relative group cursor-pointer border border-white/5 hover:border-white/20 transition-all">
              {post.type === "photo" && post.mediaUrl ? (
                <img src={post.mediaUrl} alt="Post" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full p-4 flex items-center justify-center text-center bg-[#121212]">
                  <p className="text-sm text-[#b3b3b3] font-medium line-clamp-4">{post.content}</p>
                </div>
              )}
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                <div className="flex items-center gap-2 font-bold text-white"><Heart size={20} className="fill-white" /> {post.likes?.length || 0}</div>
                <div className="flex items-center gap-2 font-bold text-white"><Share2 size={20} className="fill-white" /> {post.shares || 0}</div>
              </div>
            </div>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 bg-[#121212] rounded-xl border border-white/5">
            <span className="text-4xl mb-4">📸</span>
            <h3 className="text-xl font-bold text-white mb-2">No Posts Yet</h3>
          </div>
        )}
      </div>
    </div>
  );
}
