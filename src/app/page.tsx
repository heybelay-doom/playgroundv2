"use client";

import { useState, useMemo } from "react";
import { SEED_POSTS, CONTENT_TYPES, TEAMS, Post, ContentType, Team } from "@/lib/data";
import { PostCard } from "@/components/PostCard";
import { AddWorkModal } from "@/components/AddWorkModal";

const USEFUL_TYPES: ContentType[] = ["tool", "workflow"];

export default function Home() {
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);
  const [selectedTeam, setSelectedTeam] = useState<Team | "all">("all");
  const [selectedType, setSelectedType] = useState<ContentType | "all">("all");
  const [findMode, setFindMode] = useState(false);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(() => {
    let result = posts;

    if (findMode) {
      result = result.filter((p) => USEFUL_TYPES.includes(p.type));
    }

    if (selectedTeam !== "all") {
      result = result.filter((p) => p.team === selectedTeam);
    }

    if (selectedType !== "all") {
      result = result.filter((p) => p.type === selectedType);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)) ||
          p.team.includes(q) ||
          p.type.includes(q) ||
          p.author.toLowerCase().includes(q)
      );
    }

    return result;
  }, [posts, selectedTeam, selectedType, findMode, search]);

  const typeCounts = useMemo(() => {
    const base = selectedTeam !== "all" ? posts.filter((p) => p.team === selectedTeam) : posts;
    return Object.fromEntries(CONTENT_TYPES.map((ct) => [ct.value, base.filter((p) => p.type === ct.value).length]));
  }, [posts, selectedTeam]);

  const teamCounts = useMemo(() => {
    const base = selectedType !== "all" ? posts.filter((p) => p.type === selectedType) : posts;
    return Object.fromEntries(TEAMS.map((t) => [t.value, base.filter((p) => p.team === t.value).length]));
  }, [posts, selectedType]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-900">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-semibold text-gray-900 tracking-tight">Playground</span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, team, type, tag…"
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-black transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add Work
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Two-axis filter panel */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Space (Team) axis */}
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Space</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedTeam("all")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedTeam === "all"
                      ? "bg-gray-900 text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  All
                  <span className="ml-1.5 text-xs opacity-60">{posts.length}</span>
                </button>
                {TEAMS.map((tm) => (
                  <button
                    key={tm.value}
                    onClick={() => setSelectedTeam(selectedTeam === tm.value ? "all" : tm.value)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedTeam === tm.value
                        ? "bg-gray-900 text-white"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <span>{tm.emoji}</span>
                    {tm.label}
                    <span className="text-xs opacity-60">{teamCounts[tm.value] ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="w-px bg-gray-100 hidden sm:block" />

            {/* Content Type axis */}
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Content Type</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedType("all")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedType === "all"
                      ? "bg-gray-900 text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  All
                </button>
                {CONTENT_TYPES.map((ct) => (
                  <button
                    key={ct.value}
                    onClick={() => setSelectedType(selectedType === ct.value ? "all" : ct.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === ct.value
                        ? `${ct.color} ring-1 ring-current`
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {ct.label}
                    <span className="ml-1.5 text-xs opacity-60">{typeCounts[ct.value] ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Find mode */}
          <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
            <button
              onClick={() => {
                setFindMode((f) => !f);
                if (!findMode) setSelectedType("all");
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                findMode
                  ? "bg-violet-50 text-violet-700 border-violet-200"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              {findMode ? "Showing: Tools & Workflows only" : "Find something useful now"}
            </button>

            {(selectedTeam !== "all" || selectedType !== "all" || findMode || search) && (
              <button
                onClick={() => {
                  setSelectedTeam("all");
                  setSelectedType("all");
                  setFindMode(false);
                  setSearch("");
                }}
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Results summary */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            {filtered.length === posts.length ? (
              <span>{posts.length} posts</span>
            ) : (
              <span>
                <span className="font-medium text-gray-900">{filtered.length}</span> of {posts.length} posts
              </span>
            )}
            {selectedTeam !== "all" && (
              <span className="ml-1">
                in <span className="font-medium text-gray-700">{TEAMS.find((t) => t.value === selectedTeam)?.label}</span>
              </span>
            )}
            {selectedType !== "all" && (
              <span className="ml-1">
                · <span className="font-medium text-gray-700">{CONTENT_TYPES.find((t) => t.value === selectedType)?.label}</span>
              </span>
            )}
            {findMode && <span className="ml-1">· <span className="font-medium text-violet-600">useful mode</span></span>}
          </p>
          <p className="text-xs text-gray-400">Sorted by newest</p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-gray-400 text-sm">No results match your filters.</p>
            <button
              onClick={() => {
                setSelectedTeam("all");
                setSelectedType("all");
                setFindMode(false);
                setSearch("");
              }}
              className="mt-3 text-sm text-gray-500 underline underline-offset-2 hover:text-gray-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {showModal && (
        <AddWorkModal
          onClose={() => setShowModal(false)}
          onAdd={(post) => setPosts((prev) => [post, ...prev])}
        />
      )}
    </div>
  );
}
