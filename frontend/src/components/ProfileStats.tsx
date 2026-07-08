"use client";

import { Users, Heart, Share2 } from "lucide-react";

interface ProfileStatsProps {
  posts: any[];
  followers: number;
  following: number;
}

export default function ProfileStats({
  posts,
  followers,
  following,
}: ProfileStatsProps) {
  const totalLikes = posts.reduce((sum, post) => sum + (post.likes?.length || 0), 0);
  const totalShares = posts.reduce((sum, post) => sum + (post.shares || 0), 0);

  const stats = [
    {
      icon: Share2,
      label: "Posts",
      value: posts.length,
      color: "from-blue-600 to-cyan-600",
    },
    {
      icon: Users,
      label: "Followers",
      value: followers,
      color: "from-purple-600 to-pink-600",
    },
    {
      icon: Heart,
      label: "Total Likes",
      value: totalLikes,
      color: "from-red-600 to-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 md:gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 md:p-6 text-white overflow-hidden relative group cursor-pointer transition-transform hover:scale-105`}
          >
            {/* Decorative blur */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={18} className="opacity-80" />
                <span className="text-xs md:text-sm font-medium opacity-80">
                  {stat.label}
                </span>
              </div>
              <div className="text-2xl md:text-4xl font-bold">{stat.value}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
