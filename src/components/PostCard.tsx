"use client";

import { Post, TEAMS } from "@/lib/data";
import { TypeBadge } from "./TypeBadge";
import { useState } from "react";

export function PostCard({ post }: { post: Post }) {
  const team = TEAMS.find((t) => t.value === post.team)!;
  const [saved, setSaved] = useState(false);

  return (
    <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-gray-300 hover:shadow-md transition-all duration-200 cursor-pointer">
      {post.thumbnail && (
        <div className="aspect-[16/9] overflow-hidden bg-gray-50">
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <TypeBadge type={post.type} />
          <span className="text-xs text-gray-400 font-medium">
            {team.emoji} {team.label}
          </span>
        </div>

        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1 group-hover:text-black">
          {post.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">
          {post.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-gray-400 text-xs">
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-400">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSaved((s) => !s);
              }}
              className={`flex items-center gap-1 transition-colors ${saved ? "text-violet-600" : "hover:text-gray-600"}`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              {post.saves + (saved ? 1 : 0)}
            </button>
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {post.views}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50">
          <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-medium text-gray-600">
            {post.author.split(" ").map((n) => n[0]).join("")}
          </div>
          <span className="text-xs text-gray-400">{post.author}</span>
          <span className="text-xs text-gray-300 ml-auto">
            {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  );
}
