"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/axios";
import { Heart, Share2, Edit3 } from "lucide-react";
import EditProfileModal from "@/components/EditProfileModal";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const [posts, setPosts] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.get(`/posts/user/${user._id}`).then((res) => {
        setPosts(res.data);
        setLoading(false);
      });
    }
  }, [user]);

  const handleProfileSave = (updatedUser: any) => {
    setCurrentUser(updatedUser);
  };

  if (!user) return <div className="p-8 text-center">Please log in.</div>;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Header Bar */}
      <div className="w-full px-4 py-4 border-b-4" style={{ backgroundColor: '#e8e8e8', borderBottom: '4px solid #0066cc' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: '#000080', fontFamily: 'Georgia, serif' }}>👤 My Profile</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Profile Header Box */}
        <div className="p-4 mb-6" style={{ backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 pb-4" style={{ borderBottom: '2px solid #cccccc' }}>
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="w-32 h-32 flex items-center justify-center" style={{ backgroundColor: '#e8e8e8', border: '3px solid #0066cc' }}>
                {currentUser?.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-bold" style={{ color: '#0066cc' }}>{currentUser?.username[0].toUpperCase()}</span>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#000080', fontFamily: 'Georgia, serif' }}>
                {currentUser?.username}
              </h2>
              <p className="text-sm mb-3" style={{ color: '#333333' }}>
                {currentUser?.bio || "No bio yet. Click edit to add one!"}
              </p>
              
              {/* Details */}
              <div className="space-y-1 text-sm" style={{ color: '#666666' }}>
                {currentUser?.favoriteBook && <p><strong>📖 Reading:</strong> {currentUser.favoriteBook}</p>}
                {currentUser?.hobby && <p><strong>🎨 Passion:</strong> {currentUser.hobby}</p>}
                {currentUser?.interests && <p><strong>⭐ Interests:</strong> {currentUser.interests}</p>}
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
              <p className="text-2xl font-bold" style={{ color: '#ff1493' }}>{currentUser?.followers?.length || 0}</p>
              <p className="text-sm" style={{ color: '#666666' }}>Followers</p>
            </div>
            <div>
              <p className="text-2xl font-bold" style={{ color: '#008080' }}>{currentUser?.following?.length || 0}</p>
              <p className="text-sm" style={{ color: '#666666' }}>Following</p>
            </div>
          </div>

          {/* Edit Button */}
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="w-full md:w-auto px-6 py-2 font-bold rounded transition-all duration-100"
            style={{
              background: 'linear-gradient(180deg, #0099ff 0%, #0066cc 100%)',
              color: 'white',
              border: '2px solid #0066cc',
              cursor: 'pointer',
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = 'linear-gradient(180deg, #00ccff 0%, #0099ff 100%)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'linear-gradient(180deg, #0099ff 0%, #0066cc 100%)')}
          >
            <Edit3 className="inline mr-2" size={16} />
            Edit Profile
          </button>
        </div>

        {/* Gallery Section */}
        <div className="p-4" style={{ backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff' }}>
          <h3 className="text-xl font-bold mb-4" style={{ color: '#000080', borderBottom: '3px solid #00ff00', paddingBottom: '8px', fontFamily: 'Georgia, serif' }}>
            📷 My Gallery
          </h3>

          {!loading && posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 p-4" style={{ backgroundColor: '#f5f5f5', border: '3px dashed #cccccc' }}>
              <span className="text-4xl mb-4">📭</span>
              <h3 className="text-lg font-bold mb-2">No Posts Yet</h3>
              <p style={{ color: '#666666' }}>Be the first to share something!</p>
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

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={currentUser}
        onSave={handleProfileSave}
      />
    </div>
  );
}
