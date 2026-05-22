import { FaUserCircle } from "react-icons/fa";

export default function ProfilePage() {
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
      <div className="flex flex-col items-center">
        <FaUserCircle className="text-8xl mb-4" />

        <h1 className="text-2xl font-bold">
          Nguyen Van A
        </h1>

        <p className="text-gray-400 mt-2">
        </p>

        <div className="flex gap-10 mt-6 text-center">
          <div>
            <h2 className="font-bold text-xl">25</h2>
            <p className="text-gray-400">
              Video
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl">12K</h2>
            <p className="text-gray-400">
              Followers
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl">230K</h2>
            <p className="text-gray-400">
              Likes
            </p>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="mt-10 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-5xl mb-3">🎬</div>
          <p className="text-lg font-semibold text-white">Chưa có video nào</p>
          <p className="text-sm mt-1 text-white">Bắt đầu bằng cách đăng video đầu tiên</p>
        </div>
      </div>
    </div>
  );
}