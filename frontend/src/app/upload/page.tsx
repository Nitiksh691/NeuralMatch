"use client";

import { useState } from "react";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import { Image as ImageIcon, FileText, Loader2, Clock } from "lucide-react";

export default function UploadPage() {
  const [tab, setTab] = useState<"post" | "story">("post");
  const [postType, setPostType] = useState<"photo" | "blog">("photo");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [storyDuration, setStoryDuration] = useState("24");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    if (file) formData.append("media", file);
    
    try {
      if (tab === "post") {
        formData.append("type", postType);
        formData.append("content", content);
        await api.post("/posts", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        formData.append("durationHours", storyDuration);
        await api.post("/stories", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      router.push("/feed");
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-4 md:p-8">
      <h1 className="text-3xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
        Create New
      </h1>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTab("post")}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${
            tab === "post" ? "bg-blue-600 text-white" : "bg-white/5 text-white/50 hover:bg-white/10"
          }`}
        >
          Post
        </button>
        <button
          onClick={() => setTab("story")}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${
            tab === "story" ? "bg-purple-600 text-white" : "bg-white/5 text-white/50 hover:bg-white/10"
          }`}
        >
          Story
        </button>
      </div>

      <div className="glass-strong p-6 rounded-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {tab === "post" && (
            <div className="flex gap-4 mb-6">
              <button
                type="button"
                onClick={() => setPostType("photo")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  postType === "photo" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                <ImageIcon size={18} /> Photo
              </button>
              <button
                type="button"
                onClick={() => setPostType("blog")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  postType === "blog" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                <FileText size={18} /> Blog
              </button>
            </div>
          )}

          {(tab === "story" || (tab === "post" && postType === "photo")) && (
            <div>
              <label className="text-xs font-bold text-white/50 uppercase tracking-widest block mb-2">
                Upload Media
              </label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-white/50 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-500/20 file:text-blue-400 hover:file:bg-blue-500/30 transition-all"
                required={tab === "story" || postType === "photo"}
              />
            </div>
          )}

          {tab === "post" && (
            <div>
              <label className="text-xs font-bold text-white/50 uppercase tracking-widest block mb-2">
                Caption / Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/20 focus:outline-none focus:border-blue-500 h-32 resize-none"
                placeholder={postType === "blog" ? "Write your blog post here..." : "Write a caption..."}
                required={postType === "blog"}
              />
            </div>
          )}

          {tab === "story" && (
            <div>
              <label className="text-xs font-bold text-white/50 uppercase tracking-widest block mb-2 flex items-center gap-2">
                <Clock size={14} /> Duration (Hours)
              </label>
              <select
                value={storyDuration}
                onChange={(e) => setStoryDuration(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 appearance-none"
              >
                <option value="1">1 Hour</option>
                <option value="2">2 Hours</option>
                <option value="4">4 Hours</option>
                <option value="12">12 Hours</option>
                <option value="24">24 Hours</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-bold py-4 rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 ${
              tab === "post" ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20" : "bg-purple-600 hover:bg-purple-500 shadow-purple-500/20"
            } disabled:opacity-50`}
          >
            {loading && <Loader2 className="animate-spin" size={20} />}
            Share {tab === "post" ? "Post" : "Story"}
          </button>
        </form>
      </div>
    </div>
  );
}
