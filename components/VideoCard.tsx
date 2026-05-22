"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "@/types/video";
import {
  FaHeart,
  FaCommentDots,
  FaShare,
  FaPlay,
  FaVolumeUp,
  FaVolumeMute,
  FaFacebook,
  FaFacebookMessenger,
  FaWhatsapp,
  FaLink,
} from "react-icons/fa";

interface Props {
  video: Video;
}

export default function VideoCard({ video }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(video.likesCount);
  const [isPaused, setIsPaused] = useState(false);
  const [openComment, setOpenComment] = useState(false);
  const [openShare, setOpenShare] = useState(false);

  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(true);

  // Toggle Like
  const handleLike = () => {
    if (liked) {
      setLikes((prev) => prev - 1);
    } else {
      setLikes((prev) => prev + 1);
    }
    setLiked(!liked);
  };

  // Auto play/pause
  useEffect(() => {
    const videoElem = videoRef.current;
    if (!videoElem) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoElem.play().catch(() => { });
          setIsPaused(false);
        } else {
          videoElem.pause();
          setIsPaused(true);
          setOpenComment(false);
          setOpenShare(false);
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(videoElem);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Click play/pause
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPaused(false);
    } else {
      videoRef.current.pause();
      setIsPaused(true);
    }
  };

  // Volume control
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);


  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    if (isMuted && volume === 0) {
      setVolume(0.5);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
  };


  return (
    <section className="video-section h-screen w-full flex items-center justify-center snap-start bg-zinc-950">
      <div className="relative w-full max-w-[450px] h-[100dvh] bg-black overflow-hidden flex flex-col justify-center">
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover cursor-pointer absolute inset-0 z-0"
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onClick={togglePlay}
        />

        {/* NÚT LOA TRÊN TOP */}
        <div
          className="absolute top-6 right-4 z-30 flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-2 rounded-full group transition-all duration-300 hover:pr-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={toggleMute}
            className="text-white text-xl focus:outline-none hover:scale-110 transition duration-200"
          >
            {isMuted ? <FaVolumeMute className="text-red-400" /> : <FaVolumeUp />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-0 h-1 accent-white cursor-pointer transition-all duration-300 opacity-0 group-hover:w-20 group-hover:opacity-100"
          />
        </div>

        {/* Icon Pause lớn */}
        {isPaused && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="bg-black/40 backdrop-blur-sm rounded-full p-8 animate-pulse">
              <FaPlay className="text-white text-5xl ml-1" />
            </div>
          </div>
        )}

        {/* info */}
        <div className="absolute bottom-6 left-4 text-white z-10 pr-20 pointer-events-none">
          <h3 className="font-bold text-base md:text-lg">@{video.authorName}</h3>
          <p className="text-xs md:text-sm opacity-90 mt-1 line-clamp-2">{video.description}</p>
        </div>

        <div className="absolute bottom-20 right-3 flex flex-col items-center gap-4 text-white z-10">
          {/* Nút Like */}
          <button onClick={handleLike} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm hover:scale-105 transition">
              <FaHeart className={`text-2xl transition duration-300 ${liked ? "text-red-500" : "text-white"}`} />
            </div>
            <span className="text-xs mt-1 font-medium">{likes}</span>
          </button>

          {/* Nút Bình luận */}
          <button onClick={() => setOpenComment(true)} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm hover:scale-105 transition">
              <FaCommentDots className="text-2xl" />
            </div>
            <span className="text-xs mt-1 font-medium">{video.commentsCount}</span>
          </button>

          {/* Nút Chia sẻ */}
          <button onClick={() => setOpenShare(true)} className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm hover:scale-105 transition">
              <FaShare className="text-2xl" />
            </div>
            <span className="text-xs mt-1 font-medium">Share</span>
          </button>
        </div>

        {/* MODAL comment */}
        {openComment && (
          <div
            className="absolute inset-0 z-40 bg-black/40 flex items-end justify-center pb-16 md:pb-0"
            onClick={() => setOpenComment(false)}
          >
            <div
              className="w-full bg-white rounded-t-2xl p-4 h-[60vh] animate-slideUp flex flex-col text-black mb-0"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4 shrink-0">
                <h2 className="font-bold text-base">Bình luận ({video.commentsCount})</h2>
                <button
                  onClick={() => setOpenComment(false)}
                  className="text-xl p-1 hover:opacity-60 transition"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 space-y-4 pr-1 overflow-y-auto scrollbar-none">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-gray-300 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-xs text-gray-800">user_{i + 1}</h4>
                      <p className="text-sm text-gray-600 mt-0.5">Bình luận mẫu ..</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2 border-t pt-3 border-gray-100 shrink-0 pb-2">
                <input
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 outline-none text-sm text-black"
                  placeholder="Viết bình luận..."
                />
                <button className="bg-black text-white px-4 rounded-full text-xs font-medium active:scale-95 transition">
                  Gửi
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL share */}
        {openShare && (
          <div
            className="absolute inset-0 z-40 bg-black/40 flex items-end justify-center pb-16 md:pb-0"
            onClick={() => setOpenShare(false)}
          >
            <div
              className="w-full bg-white rounded-t-2xl p-4 pb-6 animate-slideUp text-black"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-bold text-base">Chia sẻ đến</h2>
                <button
                  onClick={() => setOpenShare(false)}
                  className="text-xl p-1 hover:opacity-60 transition"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3 text-center">
                <button className="flex flex-col items-center group">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center group-hover:scale-105 transition">
                    <FaLink className="text-white text-lg" />
                  </div>
                  <span className="text-[11px] mt-1.5 text-gray-600">Copy</span>
                </button>

                <button className="flex flex-col items-center group">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center group-hover:scale-105 transition">
                    <FaFacebook className="text-white text-lg" />
                  </div>
                  <span className="text-[11px] mt-1.5 text-gray-600">Facebook</span>
                </button>

                <button className="flex flex-col items-center group">
                  <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center group-hover:scale-105 transition">
                    <FaFacebookMessenger className="text-white text-lg" />
                  </div>
                  <span className="text-[11px] mt-1.5 text-gray-600">Messenger</span>
                </button>

                <button className="flex flex-col items-center group">
                  <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center group-hover:scale-105 transition">
                    <FaWhatsapp className="text-white text-lg" />
                  </div>
                  <span className="text-[11px] mt-1.5 text-gray-600">WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
