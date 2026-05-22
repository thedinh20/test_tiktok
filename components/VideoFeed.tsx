import { videos } from "@/data/videos";
import VideoCard from "./VideoCard";

export default function VideoFeed() {
  return (
    <main
      className="
        h-screen w-full 
        overflow-y-scroll 
        snap-y snap-mandatory 
        scrollbar-none
      "
    >
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </main>
  );
}