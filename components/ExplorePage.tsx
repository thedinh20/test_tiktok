export default function ExplorePage() {
  return (
    <div
      className="
        min-h-screen
        bg-black
        text-white
        p-6
        md:ml-24
      "
    >
      <h1 className="text-3xl font-bold mb-6">
        Khám phá
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="
              bg-gray-800
              rounded-xl
              aspect-[9/16]
              overflow-hidden
              hover:scale-105
              transition
              cursor-pointer
            "
          >
            <div className="h-full flex items-center justify-center text-gray-400">
              Video {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}