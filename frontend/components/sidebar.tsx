"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Bot,
  Home,
  MessageSquare,
  MoreHorizontal,
  Settings,
  Plus,
  Moon,
  X,
  LogOut,
} from "lucide-react";
import { userAuthStore } from "@/utils/store";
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

  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Profile Popover & Auth States
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const user = userAuthStore((state) => state.user);
  const logout = userAuthStore((state) => state.logout);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
    router.replace("/auth");
  };

  const userInitial =
    user?.username?.charAt(0).toUpperCase() ||
    user?.email?.charAt(0).toUpperCase() ||
    "U";

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEmail("");
    setError(null);
    setSuccess(null);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/email/invite`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send invite");
      }

      setSuccess("Invitation sent successfully!");
      setEmail("");

      // Optional: Auto-close modal after a short delay
      setTimeout(() => {
        handleCloseModal();
      }, 1200);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <aside className="flex h-full w-17.5 shrink-0 flex-col items-center justify-between bg-[#3F0E40] py-3 text-white select-none">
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
          <div className="my-1 h-px w-7 bg-white/15" />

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
            onClick={() => setIsModalOpen(true)}
            title="Invite people"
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

          {/* User Avatar with Status Badge & Logout Popover */}
          <div ref={profileRef} className="relative mt-1">
            <button
              type="button"
              title="Profile"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="relative block focus:outline-none"
            >
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-indigo-500 text-xs font-bold text-white transition hover:opacity-90">
                {userInitial}
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#3F0E40]">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            </button>

            {isProfileOpen && (
              <div className="absolute bottom-0 left-12 z-50 w-52 rounded-xl border border-gray-200 bg-white p-1.5 text-sm text-gray-900 shadow-2xl">
                <div className="border-b border-gray-100 px-3 py-2">
                  <p className="truncate font-semibold text-gray-900">
                    {user?.username || "User"}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {user?.email || "Active"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Invite / Create Modal */}
      {isModalOpen && (
        <div
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 text-gray-900 shadow-2xl"
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Invite to Workspace
              </h2>
              <button
                onClick={handleCloseModal}
                className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label
                  htmlFor="invite-email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Email address
                </label>
                <input
                  id="invite-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@work-email.com"
                  disabled={isLoading}
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 outline-none transition focus:border-[#3F0E40] focus:ring-2 focus:ring-[#3F0E40]/20 disabled:opacity-50"
                />
              </div>

              {/* Error / Success Feedback */}
              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                  {error}
                </p>
              )}
              {success && (
                <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                  {success}
                </p>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={isLoading}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !email.trim()}
                  className="rounded-lg bg-[#3F0E40] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#521553] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? "Sending..." : "Send Invite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
