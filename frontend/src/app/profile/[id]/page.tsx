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

  if (loading) return <div className="p-8 text-center">Loading profile...</div>;
  if (!user) return <div className="p-8 text-center">User not found.</div>;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Header Bar */}
      <div className="w-full px-4 py-4 border-b-4" style={{ backgroundColor: '#e8e8e8', borderBottom: '4px solid #0066cc' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: '#000080', fontFamily: 'Georgia, serif' }}>👤 User Profile</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Profile Header Box */}
        <div className="p-4 mb-6" style={{ backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 pb-4" style={{ borderBottom: '2px solid #cccccc' }}>
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="w-32 h-32 flex items-center justify-center" style={{ backgroundColor: '#e8e8e8', border: '3px solid #0066cc' }}>
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-bold" style={{ color: '#0066cc' }}>{user.username[0].toUpperCase()}</span>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#000080', fontFamily: 'Georgia, serif' }}>
                {user.username}
              </h2>
              <p className="text-sm mb-3" style={{ color: '#333333' }}>
                {user.bio || "No bio available"}
              </p>
              
              {/* Details */}
              <div className="space-y-1 text-sm" style={{ color: '#666666' }}>
                {user.favoriteBook && <p><strong>📖 Reading:</strong> {user.favoriteBook}</p>}
                {user.hobby && <p><strong>🎨 Passion:</strong> {user.hobby}</p>}
                {user.interests && <p><strong>⭐ Interests:</strong> {user.interests}</p>}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <p className="text-2xl font-bold" style={{ color: '#0066cc' }}>{posts.length}</p>
              <p className="text-sm" style={{ color: '#666666' }}>Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: '#ff1493' }}>{user.followers?.length || 0}</p>
              <p className="text-sm" style={{ color: '#666666' }}>Followers</p>
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: '#008080' }}>{user.following?.length || 0}</p>
              <p className="text-sm" style={{ color: '#666666' }}>Following</p>
            </div>
          </div>

          {/* Follow Button */}
          {currentUser && currentUser._id !== id && (
            <button
              onClick={toggleFollow}
              className="w-full md:w-auto px-6 py-2 font-bold rounded transition-all duration-100"
              style={{
                background: isFollowing ? '#e8e8e8' : 'linear-gradient(180deg, #00ff00 0%, #00cc00 100%)',
                color: isFollowing ? '#000000' : '#000080',
                border: isFollowing ? '2px solid #999999' : '2px solid #00cc00',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => {
                if (isFollowing) {
                  e.currentTarget.style.background = '#d0d0d0';
                } else {
                  e.currentTarget.style.background = 'linear-gradient(180deg, #00ff00 0%, #00dd00 100%)';
                }
              }}
              onMouseOut={(e) => {
                if (isFollowing) {
                  e.currentTarget.style.background = '#e8e8e8';
                } else {
                  e.currentTarget.style.background = 'linear-gradient(180deg, #00ff00 0%, #00cc00 100%)';
                }
              }}
            >
              {isFollowing ? <><Check size={16} className="inline mr-2" />Following</> : <><UserPlus size={16} className="inline mr-2" />Follow</>}
            </button>
          )}
        </div>

        {/* Gallery Section */}
        <div className="p-4" style={{ backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff' }}>
          <h3 className="text-xl font-bold mb-4" style={{ color: '#000080', borderBottom: '3px solid #00ff00', paddingBottom: '8px', fontFamily: 'Georgia, serif' }}>
            📷 Gallery
          </h3>

          {posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 p-4" style={{ backgroundColor: '#f5f5f5', border: '3px dashed #cccccc' }}>
              <span className="text-4xl mb-4">📭</span>
              <h3 className="text-lg font-bold mb-2">No Posts</h3>
              <p style={{ color: '#666666' }}>This user hasn&apos;t shared any posts yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {posts.map((post: any) => (
                <div
                  key={post._id}
                  className="p-2 transition-all duration-100"
                  style={{ backgroundColor: '#f9f9f9', border: '2px solid #cccccc' }}
                >
                  {post.type === "photo" && post.mediaUrl ? (
                    <img
                      src={post.mediaUrl}
                      alt="Post"
                      className="w-full h-40 object-cover mb-2"
                      style={{ border: '1px solid #999999' }}
                    />
                  ) : (
                    <div className="w-full h-40 p-2 flex items-center justify-center text-center mb-2" style={{ backgroundColor: '#e8e8e8', border: '1px solid #999999' }}>
                      <p className="text-sm line-clamp-4">{post.content}</p>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span style={{ color: '#ff1493' }}>❤️ {post.likes?.length || 0}</span>
                    <span style={{ color: '#0066cc' }}>📤 {post.shares || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
