"use client";

import { useState, useRef } from "react";
import { X, Upload, Loader2 } from "lucide-react";
import api from "@/lib/axios";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onSave: (updatedUser: any) => void;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  user,
  onSave,
}: EditProfileModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>(user?.avatarUrl || "");
  const [formData, setFormData] = useState({
    username: user?.username || "",
    bio: user?.bio || "",
    favoriteBook: user?.favoriteBook || "",
    hobby: user?.hobby || "",
    interests: user?.interests || "",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("username", formData.username);
      formDataToSend.append("bio", formData.bio);
      formDataToSend.append("favoriteBook", formData.favoriteBook);
      formDataToSend.append("hobby", formData.hobby);
      formDataToSend.append("interests", formData.interests);

      // If image was changed and is a data URL (new upload)
      if (previewImage.startsWith("data:")) {
        const blob = await fetch(previewImage).then((r) => r.blob());
        formDataToSend.append("avatar", blob, "profile-pic.jpg");
      }

      const response = await api.put("/users/profile", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      onSave(response.data);
      onClose();
    } catch (error) {
      console.error("Failed to save profile", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#121212] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#121212] border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Edit Profile</h2>
          <button
            onClick={onClose}
            disabled={loading}
            className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Photo Section */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-white">
              Profile Photo
            </label>
            <div className="flex flex-col gap-4">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#2e77d0] bg-[#181818] flex-shrink-0 mx-auto">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl">
                    📷
                  </div>
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#2e77d0] hover:bg-[#3b82f6] text-white font-semibold rounded-xl transition-colors disabled:opacity-50"
              >
                <Upload size={18} />
                Upload Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Username */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#2e77d0] transition-colors disabled:opacity-50"
              placeholder="Enter your username"
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              disabled={loading}
              maxLength={150}
              rows={3}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#2e77d0] transition-colors resize-none disabled:opacity-50"
              placeholder="Tell us about yourself..."
            />
            <p className="text-xs text-white/40">
              {formData.bio.length}/150 characters
            </p>
          </div>

          {/* Favorite Book */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white">
              Favorite Book
            </label>
            <input
              type="text"
              name="favoriteBook"
              value={formData.favoriteBook}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#2e77d0] transition-colors disabled:opacity-50"
              placeholder="e.g., The Great Gatsby"
            />
          </div>

          {/* Hobby */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white">
              Hobby / Passion
            </label>
            <input
              type="text"
              name="hobby"
              value={formData.hobby}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#2e77d0] transition-colors disabled:opacity-50"
              placeholder="e.g., Photography, Gaming, Music"
            />
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-white">
              Interests (comma-separated)
            </label>
            <input
              type="text"
              name="interests"
              value={formData.interests}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#2e77d0] transition-colors disabled:opacity-50"
              placeholder="e.g., Travel, Cooking, Art"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#2e77d0] to-[#3b82f6] hover:from-[#3b82f6] hover:to-[#60a5fa] text-white font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
