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

  if (loading) return <div className="flex justify-center mt-20 text-gray-600">Loading feed...</div>;

  return (
    <div className="w-full h-full min-h-screen" style={{backgroundColor: '#f5f5f5'}}>
      {/* Header Bar */}
      <div className="w-full px-4 py-4 border-b-4" style={{backgroundColor: '#e8e8e8', borderBottom: '4px solid #0066cc'}}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold" style={{color: '#000080', fontFamily: 'Georgia, serif'}}>📰 News Feed</h2>
        </div>
      </div>

      {/* Stories Section */}
      <div className="w-full px-4 py-4 border-b-2" style={{borderBottom: '2px dashed #cccccc'}}>
        <div className="max-w-4xl mx-auto">
          <h3 className="text-lg font-bold mb-3" style={{color: '#0066cc', borderLeft: '4px solid #ff1493', paddingLeft: '8px'}}>📸 Stories</h3>
          
          <div className="flex gap-4 overflow-x-auto pb-3" style={{scrollBehavior: 'auto'}}>
            {/* Create Story Button */}
            <Link href="/upload" className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer">
              <div className="w-20 h-20 flex items-center justify-center transition-all duration-100" style={{border: '4px solid #0066cc', backgroundColor: '#ffffff'}}>
                <span className="text-3xl" style={{color: '#0066cc'}}>+</span>
              </div>
              <span className="text-sm font-bold">Add Story</span>
            </Link>

            {/* Active Stories */}
            {stories.map((story: any) => (
              <Link key={story._id} href={`/profile/${story.author._id}`} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer">
                <div className="w-20 h-20 p-1 flex items-center justify-center transition-all duration-100" style={{border: '4px solid #ff1493', backgroundColor: '#ffffff'}}>
                  <img
                    src={story.mediaUrl}
                    alt="Story"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-center truncate w-20">{story.author.username}</span>
              </Link>
            ))}
            {stories.length === 0 && (
              <div className="flex items-center text-gray-600 text-sm font-medium h-20">
                No stories yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Feed Container */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4" style={{color: '#000080', borderBottom: '3px solid #00ff00', paddingBottom: '8px'}}>Your Feed</h2>
        
        <div className="space-y-6">
          {posts.map((post: any) => (
            <div key={post._id} className="p-4 transition-all duration-100" style={{backgroundColor: '#ffffff', border: '2px solid #999999', borderRight: '2px solid #ffffff', borderBottom: '2px solid #ffffff'}}>
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-3 pb-3" style={{borderBottom: '2px solid #cccccc'}}>
                <Link href={`/profile/${post.author._id}`}>
                  <div className="w-12 h-12 flex items-center justify-center cursor-pointer" style={{backgroundColor: '#e8e8e8', border: '2px solid #999999'}}>
                    {post.author.avatarUrl ? (
                      <img src={post.author.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-bold text-lg">{post.author.username[0].toUpperCase()}</span>
                    )}
                  </div>
                </Link>
                <div>
                  <Link href={`/profile/${post.author._id}`}>
                    <h3 className="font-bold text-base hover:underline" style={{color: '#0066cc'}}>{post.author.username}</h3>
                  </Link>
                  <p className="text-xs" style={{color: '#666666'}}>{new Date(post.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Post Image */}
              {post.type === "photo" && post.mediaUrl && (
                <div className="mb-4 border-2 border-gray-400" style={{maxHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <img src={post.mediaUrl} alt="Post" className="w-full h-full object-cover" style={{maxHeight: '400px'}} />
                </div>
              )}
              
              {/* Post Content */}
              {post.content && (
                <p className="text-sm leading-relaxed mb-4" style={{color: '#333333'}}>{post.content}</p>
              )}

              {/* Post Actions */}
              <div className="flex items-center gap-6 pt-3" style={{borderTop: '1px solid #cccccc'}}>
                <button
                  onClick={() => handleLike(post._id)}
                  className="flex items-center gap-2 font-bold transition-all duration-100 hover:scale-105"
                  style={{color: post.likes?.length ? '#ff1493' : '#333333'}}
                >
                  <Heart size={18} fill={post.likes?.length ? '#ff1493' : 'none'} />
                  <span>{post.likes?.length || 0}</span>
                </button>
                <button
                  onClick={() => handleShare(post._id)}
                  className="flex items-center gap-2 font-bold transition-all duration-100 hover:scale-105"
                  style={{color: '#0066cc'}}
                >
                  <Share2 size={18} />
                  <span>{post.shares || 0}</span>
                </button>
              </div>
            </div>
          ))}
          {posts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 p-4" style={{backgroundColor: '#ffffff', border: '3px dashed #cccccc'}}>
              <span className="text-4xl mb-4">📭</span>
              <h3 className="text-lg font-bold mb-2">No Posts Yet</h3>
              <p style={{color: '#666666'}}>Be the first to share something!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
