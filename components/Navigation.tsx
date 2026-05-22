"use client";

import {
  FaHome,
  FaCompass,
  FaUser,
} from "react-icons/fa";

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navigation({
  activeTab,
  setActiveTab,
}: Props) {
  const menuItems = [
    {
      id: "home",
      label: "Trang chủ",
      icon: <FaHome className="text-2xl" />,
    },
    {
      id: "explore",
      label: "Khám phá",
      icon: <FaCompass className="text-2xl" />,
    },
    {
      id: "profile",
      label: "Hồ sơ",
      icon: <FaUser className="text-2xl" />,
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="
          hidden md:flex
          fixed left-0 top-0
          h-screen w-24
          bg-black/90
          backdrop-blur-md
          border-r border-gray-800
          flex-col items-center
          justify-center
          gap-10
          text-white
          z-50
        "
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() =>
              setActiveTab(item.id)
            }
            className={`
              flex flex-col items-center gap-2 transition
              ${activeTab === item.id
                ? "text-red-500 scale-110"
                : "text-white"
              }
            `}
          >
            {item.icon}

            <span className="text-sm">
              {item.label}
            </span>
          </button>
        ))}
      </aside>

      {/* Mobile Bottom Nav */}
      <nav
        className="
          md:hidden
          fixed bottom-0 left-0
          w-full h-16
          bg-black/95
          border-t border-gray-800
          flex items-center justify-around
          text-white
          z-50
        "
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() =>
              setActiveTab(item.id)
            }
            className={`
              flex flex-col items-center text-xs transition
              ${activeTab === item.id
                ? "text-red-500 scale-110"
                : "text-white"
              }
            `}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
    </>
  );
}