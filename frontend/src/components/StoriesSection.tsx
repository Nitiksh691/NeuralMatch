"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

interface Story {
  id: string;
  title: string;
  icon: string;
  content: string;
  timestamp: string;
  bgGradient: string;
}

interface StoriesSectionProps {
  user: any;
  isOwnProfile: boolean;
  onAddStory?: () => void;
}

export default function StoriesSection({
  user,
  isOwnProfile,
  onAddStory,
}: StoriesSectionProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  // Sample stories - in a real app, this would come from the API
  const stories: Story[] = [
    {
      id: "1",
      title: "Currently Reading",
      icon: "📖",
      content: user?.favoriteBook || "Not specified",
      timestamp: "Today",
      bgGradient: "from-blue-600 to-cyan-600",
    },
    {
      id: "2",
      title: "Hobby",
      icon: "🎨",
      content: user?.hobby || "Not specified",
      timestamp: "Today",
      bgGradient: "from-purple-600 to-pink-600",
    },
    {
      id: "3",
      title: "Interests",
      icon: "⭐",
      content: user?.interests || "Not specified",
      timestamp: "Today",
      bgGradient: "from-green-600 to-emerald-600",
    },
  ];

  const handlePrevStory = () => {
    setCurrentStoryIndex((prev) =>
      prev === 0 ? stories.length - 1 : prev - 1
    );
  };

  const handleNextStory = () => {
    setCurrentStoryIndex((prev) =>
      prev === stories.length - 1 ? 0 : prev + 1
    );
  };

  const currentStory = stories[currentStoryIndex];

  return (
    <div className="w-full space-y-6">
      {/* Stories Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Stories</h3>
          <p className="text-xs text-white/40 mt-1">Quick glimpse into their world</p>
        </div>
        {isOwnProfile && (
          <button
            onClick={onAddStory}
            className="flex items-center gap-2 px-4 py-2 bg-[#2e77d0] hover:bg-[#3b82f6] text-white rounded-full text-sm font-semibold transition-colors"
          >
            <Plus size={16} />
            Add Story
          </button>
        )}
      </div>

      {/* Story Carousel */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Story Card */}
          <div
            className={`bg-gradient-to-br ${currentStory.bgGradient} rounded-2xl p-8 min-h-72 flex flex-col justify-between text-white relative overflow-hidden md:col-span-3 group cursor-pointer transition-transform hover:scale-[1.02]`}
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />

            {/* Content */}
            <div className="relative z-10">
              <div className="text-5xl mb-4">{currentStory.icon}</div>
              <h4 className="text-2xl font-bold mb-2">{currentStory.title}</h4>
              <p className="text-sm text-white/70">{currentStory.timestamp}</p>
            </div>

            <div className="relative z-10">
              <p className="text-lg font-medium line-clamp-3">
                {currentStory.content}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="relative z-10 mt-4 bg-white/20 rounded-full h-1">
              <div
                className="bg-white h-full rounded-full transition-all"
                style={{
                  width: `${((currentStoryIndex + 1) / stories.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={handlePrevStory}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:translate-x-0 md:left-4 p-2 hover:bg-white/10 rounded-full transition-colors z-20 text-white/60 hover:text-white"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNextStory}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-0 md:right-4 p-2 hover:bg-white/10 rounded-full transition-colors z-20 text-white/60 hover:text-white"
        >
          <ChevronRight size={24} />
        </button>

        {/* Story Indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {stories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStoryIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentStoryIndex
                  ? "w-8 bg-[#2e77d0]"
                  : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
