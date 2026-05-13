"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Shield, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const baseLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const donateHref = user ? "/dashboard/donate" : "/donate/choose";
  const navLinks = [...baseLinks, { href: donateHref, label: "Donate" }];
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push("/");
  };

  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl"
          style={{ fontFamily: "Sora, sans-serif", color: "#0B4F6C" }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#0B4F6C" }}>
            <Shield size={18} color="white" />
          </div>
          BimaLink
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href}
              className={`text-sm font-medium transition-colors hover:text-[#0B4F6C] ${pathname === href ? "text-[#0B4F6C]" : "text-slate-600"}`}>
              {label}
            </Link>
          ))}
          {user && (
            <Link href="/dashboard"
              className={`text-sm font-medium transition-colors hover:text-[#0B4F6C] flex items-center gap-1.5 ${isDashboard ? "text-[#0B4F6C]" : "text-slate-600"}`}>
              <LayoutDashboard size={15} /> Dashboard
            </Link>
          )}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "#0B4F6C" }}>
                  {user.username.charAt(0).toUpperCase()}
                </div>
                {user.username}
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1 z-50">
                  <Link href="/dashboard" onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                    <LayoutDashboard size={15} /> Dashboard
                  </Link>
                  <div className="border-t border-slate-100 my-1" />
                  <button onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full text-left">
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/signup"
                className="text-sm font-semibold px-4 py-2 rounded-lg border-2 transition-colors hover:bg-[#0B4F6C] hover:text-white"
                style={{ borderColor: "#0B4F6C", color: "#0B4F6C" }}>
                Apply BIMA
              </Link>

              <Link href="/login"
                className="text-sm font-semibold px-4 py-2 rounded-lg border-2 transition-colors hover:bg-[#0B4F6C] hover:text-white"
                style={{ borderColor: "#0B4F6C", color: "#0B4F6C" }}>
                Login
              </Link>

              <Link href={donateHref}
                className="text-sm font-semibold px-4 py-2 rounded-lg transition-opacity hover:opacity-90 hove:color-white"
                style={{ background: "#00C896", color: "#013220" }}>
                Donate
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-3">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`text-sm font-medium py-1 ${pathname === href ? "text-[#0B4F6C]" : "text-slate-600"}`}>
              {label}
            </Link>
          ))}
          {user && (
            <Link href="/dashboard" onClick={() => setOpen(false)}
              className="text-sm font-medium py-1 text-slate-600 flex items-center gap-1.5">
              <LayoutDashboard size={15} /> Dashboard
            </Link>
          )}
          <div className="flex gap-2 pt-2 border-t border-slate-100">
            {user ? (
              <button onClick={() => { handleLogout(); setOpen(false); }}
                className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border border-red-200 text-red-600">
                <LogOut size={14} /> Sign out
              </button>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg border-2"
                  style={{ borderColor: "#0B4F6C", color: "#0B4F6C" }}>Login</Link>
                <Link href="/signup" onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg border-2"
                  style={{ borderColor: "#0B4F6C", color: "#0B4F6C" }}>Sign up</Link>
                <Link href={donateHref} onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg"
                  style={{ background: "#00C896", color: "#013220" }}>Donate</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
