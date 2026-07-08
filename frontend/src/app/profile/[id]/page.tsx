"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Heart, Share2, UserPlus, Check, BookOpen, Flame, Zap, Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useParams } from "next/navigation";
import ProfileStats from "@/components/ProfileStats";
import StoriesSection from "@/components/StoriesSection";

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
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#000000]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2e77d0]/20 to-transparent pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          {/* Profile Header */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 relative z-10">
            {/* Avatar */}
            <div className="flex justify-center md:justify-start">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#2e77d0] to-[#3b82f6] rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-[#181818] overflow-hidden border-4 border-[#2e77d0] flex-shrink-0">
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl font-black text-[#2e77d0]/40">
                      {user.username[0].toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="md:col-span-3 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                      {user.username}
                    </h1>
                    <Sparkles size={28} className="text-[#2e77d0]" />
                  </div>
                </div>

                {/* Bio and Details */}
                <div className="space-y-3">
                  <p className="text-base md:text-lg text-white/80 max-w-2xl">
                    {user.bio || "No bio available"}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 py-4">
                    {user.favoriteBook && (
                      <div className="flex items-center gap-2 bg-[#181818] rounded-lg px-3 py-2 border border-white/10">
                        <BookOpen size={16} className="text-[#2e77d0]" />
                        <span className="text-xs text-white/70">
                          <span className="font-bold text-white">Reading:</span> {user.favoriteBook}
                        </span>
                      </div>
                    )}
                    {user.hobby && (
                      <div className="flex items-center gap-2 bg-[#181818] rounded-lg px-3 py-2 border border-white/10">
                        <Flame size={16} className="text-orange-500" />
                        <span className="text-xs text-white/70">
                          <span className="font-bold text-white">Passion:</span> {user.hobby}
                        </span>
                      </div>
                    )}
                    {user.interests && (
                      <div className="flex items-center gap-2 bg-[#181818] rounded-lg px-3 py-2 border border-white/10">
                        <Zap size={16} className="text-yellow-500" />
                        <span className="text-xs text-white/70">
                          <span className="font-bold text-white">Interests:</span> {user.interests}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Follow Button */}
                {!isOwnProfile && currentUser && (
                  <button 
                    onClick={toggleFollow}
                    className={`w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 transform ${
                      isFollowing 
                        ? "bg-[#181818] hover:bg-[#282828] text-white border border-white/20 hover:scale-105" 
                        : "bg-gradient-to-r from-[#2e77d0] to-[#3b82f6] hover:from-[#3b82f6] hover:to-[#60a5fa] text-white hover:scale-105"
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <Check size={18} />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus size={18} />
                        Follow
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mb-16">
            <ProfileStats
              posts={posts}
              followers={user.followers?.length || 0}
              following={user.following?.length || 0}
            />
          </div>
        </div>
      </div>

      {/* Stories Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 border-t border-white/5">
        <StoriesSection
          user={user}
          isOwnProfile={false}
        />
      </div>

      {/* Posts Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 border-t border-white/5">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">Gallery</h3>
          <p className="text-sm text-white/40">Their amazing posts and moments</p>
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-[#121212]/50 border-2 border-dashed border-white/10 rounded-2xl">
            <div className="text-5xl mb-4">📸</div>
            <h3 className="text-xl font-bold text-white mb-2">No Posts Yet</h3>
            <p className="text-white/50 text-center">
              This user hasn&apos;t shared any posts yet
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {posts.map((post: any) => (
              <div
                key={post._id}
                className="group relative overflow-hidden rounded-2xl aspect-square bg-[#181818] border border-white/10 hover:border-[#2e77d0] transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-[#2e77d0]/20"
              >
                {post.type === "photo" && post.mediaUrl ? (
                  <img
                    src={post.mediaUrl}
                    alt="Post"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full p-4 flex items-center justify-center text-center bg-gradient-to-br from-[#2e77d0]/20 to-[#3b82f6]/20 group-hover:from-[#2e77d0]/40 group-hover:to-[#3b82f6]/40 transition-colors">
                    <p className="text-sm text-white/80 line-clamp-4 font-medium">
                      {post.content}
                    </p>
                  </div>
                )}

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 font-bold text-white transform group-hover:scale-110 transition-transform">
                      <Heart size={18} className="fill-white" />
                      <span>{post.likes?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-2 font-bold text-white transform group-hover:scale-110 transition-transform">
                      <Share2 size={18} className="fill-white" />
                      <span>{post.shares || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
