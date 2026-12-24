"use client";

import React, { useState } from "react";
import {
  Bot,
  Home,
  MessageSquare,
  MoreHorizontal,
  Settings,
  Plus,
  Moon,
} from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  hasNotification?: boolean;
};

const topNavItems: NavItem[] = [
  { id: "slackbot", label: "Slackbot", icon: Bot },
  { id: "home", label: "Home", icon: Home },
  { id: "dms", label: "DMs", icon: MessageSquare },
  { id: "more", label: "More", icon: MoreHorizontal },
];

function Sidebar() {
  const [activeTab, setActiveTab] = useState<string>("more");

  return (
    <aside className="flex h-full w-[70px] shrink-0 flex-col items-center justify-between bg-[#3F0E40] py-3 text-white select-none">
      {/* Top Section: Workspace Badge & Main Navigation */}
      <div className="flex w-full flex-col items-center gap-3">
        {/* Workspace Initials Badge */}
        <button
          title="Workspace"
          className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg bg-[#A3A3A3] text-sm font-bold text-[#1D1C1D] transition hover:opacity-90"
        >
          SS
        </button>

        {/* Primary Nav Items */}
        <nav className="flex w-full flex-col items-center gap-2">
          {topNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="group flex w-full flex-col items-center gap-1 py-0.5 text-white/80 transition hover:text-white"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "group-hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span
                  className={`text-[11px] leading-tight tracking-tight ${
                    isActive ? "font-semibold text-white" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Subtle Divider */}
        <div className="my-1 h-[1px] w-7 bg-white/15" />

        {/* Admin Item with Notification Dot */}
        <button
          onClick={() => setActiveTab("admin")}
          className="group flex w-full flex-col items-center gap-1 py-0.5 text-white/80 transition hover:text-white"
        >
          <div
            className={`relative flex h-9 w-9 items-center justify-center rounded-lg transition ${
              activeTab === "admin"
                ? "bg-white/20 text-white"
                : "group-hover:bg-white/10"
            }`}
          >
            <Settings className="h-5 w-5" strokeWidth={2} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#D99BFF]" />
          </div>
          <span
            className={`text-[11px] leading-tight tracking-tight ${
              activeTab === "admin" ? "font-semibold text-white" : "font-medium"
            }`}
          >
            Admin
          </span>
        </button>
      </div>

      {/* Bottom Section: Quick Actions & User Profile */}
      <div className="flex flex-col items-center gap-3">
        {/* Create / Add Button */}
        <button
          title="Create new"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Dark Mode / Snooze Toggle */}
        <button
          title="Notifications / Theme"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <Moon className="h-4 w-4" />
        </button>

        {/* User Avatar with Status Badge */}
        <button title="Profile" className="relative mt-1">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-indigo-500 text-xs font-bold text-white">
            {/* Replace with <img src={user.avatar} alt="User" className="h-full w-full object-cover" /> */}
            U
          </div>
          {/* Away / Snooze Status Dot */}
          <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#3F0E40]">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
