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
    <div className="w-full min-h-screen" style={{backgroundColor: '#fafafa'}}>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-semibold mb-8">Create</h1>

        {/* Tabs */}
        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button
            onClick={() => setTab("post")}
            className={`pb-4 font-semibold text-sm border-b-2 transition-colors ${
              tab === "post" ? "border-gray-800" : "border-transparent text-gray-500"
            }`}
          >
            POST
          </button>
          <button
            onClick={() => setTab("story")}
            className={`pb-4 font-semibold text-sm border-b-2 transition-colors ${
              tab === "story" ? "border-gray-800" : "border-transparent text-gray-500"
            }`}
          >
            STORY
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {tab === "post" && (
              <div className="flex gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setPostType("photo")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    postType === "photo" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <ImageIcon size={18} /> Photo
                </button>
                <button
                  type="button"
                  onClick={() => setPostType("blog")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    postType === "blog" ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <FileText size={18} /> Blog
                </button>
              </div>
            )}

            {(tab === "story" || (tab === "post" && postType === "photo")) && (
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-3">
                  Upload Media
                </label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:border-gray-200 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 transition-all"
                  required={tab === "story" || postType === "photo"}
                />
              </div>
            )}

            {tab === "post" && (
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-3">
                  Caption / Content
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 h-32 resize-none"
                  placeholder={postType === "blog" ? "Write your blog post here..." : "Write a caption..."}
                  required={postType === "blog"}
                />
              </div>
            )}

            {tab === "story" && (
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-3 flex items-center gap-2">
                  <Clock size={16} /> Duration (Hours)
                </label>
                <select
                  value={storyDuration}
                  onChange={(e) => setStoryDuration(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg p-3 text-gray-900 focus:outline-none focus:border-gray-400 appearance-none"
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
              className="w-full text-white font-semibold py-3 rounded-lg transition-all flex justify-center items-center gap-2 hover:opacity-90 disabled:opacity-50"
              style={{backgroundColor: '#e1306c'}}
            >
              {loading && <Loader2 className="animate-spin" size={20} />}
              Share {tab === "post" ? "Post" : "Story"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
