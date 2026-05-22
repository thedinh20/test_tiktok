"use client";

import { useState, useEffect } from "react";

import Navigation from "@/components/Navigation";
import VideoFeed from "@/components/VideoFeed";
import ExplorePage from "@/components/ExplorePage";
import ProfilePage from "@/components/ProfilePage";

export default function Home() {
  const [activeTab, setActiveTab] =
    useState("home");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [activeTab]);

  return (
    <main className="bg-black min-h-screen">
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === "home" && <VideoFeed />}

      {activeTab === "explore" && (
        <ExplorePage />
      )}

      {activeTab === "profile" && (
        <ProfilePage />
      )}
    </main>
  );
}