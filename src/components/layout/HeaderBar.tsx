"use client";

import { Bell, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

interface HeaderBarProps {
  title?: string;
}

export function HeaderBar({ title = "Dashboard" }: HeaderBarProps) {
  const [openMenu, setOpenMenu] = useState(false);

  // Dummy user data (nanti bisa diambil dari auth/session)
  const user = {
    name: "Ichsanul Kamil",
    avatar: "https://i.pravatar.cc/150?img=5",
    role: "Administrator",
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-10">
      {/* PAGE TITLE */}
      <h2 className="text-xl font-semibold text-gray-800 tracking-tight">
        {title}
      </h2>

      {/* ACTIONS */}
      <div className="flex items-center gap-4 relative">
        {/* NOTIFICATION BUTTON */}
        <button className="p-2 hover:bg-gray-100 rounded-full relative">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* USER PROFILE DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center gap-3 p-1 pr-2 rounded-full hover:bg-gray-100 transition"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-800 leading-tight">
                {user.name}
              </p>
              <p className="text-xs text-gray-500">{user.role}</p>
            </div>
            <ChevronDown
              className={clsx(
                "w-4 h-4 text-gray-600 transition-transform",
                openMenu && "rotate-180"
              )}
            />
          </button>

          {/* DROPDOWN MENU */}
          {openMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
              <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                <User className="w-4 h-4" /> Profile
              </button>
              <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <hr className="my-1 border-gray-100" />
              <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
