"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Shield, Bell, Settings, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="h-16 px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl"
          style={{ fontFamily: "Sora, sans-serif", color: "#0B4F6C" }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#0B4F6C" }}>
            <Shield size={18} color="white" />
          </div>
          BimaLink Dashboard
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="p-2 rounded-xl hover:bg-slate-50 transition-colors text-slate-600">
            <Bell size={20} />
          </button>

          {/* Settings */}
          <Link href="/dashboard/profile" className="p-2 rounded-xl hover:bg-slate-50 transition-colors text-slate-600">
            <Settings size={20} />
          </Link>

          {/* User dropdown */}
          <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: "#0B4F6C" }}>
                {user?.username.charAt(0).toUpperCase()}
              </div>
              {user?.username}
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-lg py-1 z-50">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{user?.username}</p>
                </div>
                <button onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full text-left">
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
