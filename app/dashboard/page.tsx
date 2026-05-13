"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  FileText, Heart, ArrowRight, Clock, Shield,
  CheckCircle, AlertCircle, Phone
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  const quickActions = [
    {
      href: "/dashboard/apply",
      icon: FileText,
      label: "Apply for BIMA",
      desc: "Start your health insurance application",
      color: "#0B4F6C",
      bg: "#EFF6FF",
    },
    {
      href: "/dashboard/donate",
      icon: Heart,
      label: "Donate to fund",
      desc: "Help others get health coverage",
      color: "#DC2626",
      bg: "#FEF2F2",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      {/* Welcome banner */}
      <div className="rounded-2xl p-8 mb-8 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#0B4F6C 0%,#065F46 100%)" }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
          style={{ background: "#00C896", transform: "translate(30%,-30%)" }} />
        <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.75)" }}>Welcome back,</p>
        <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: "Sora,sans-serif" }}>{user?.username} 👋</h1>
        <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.7)" }}>
          Registered phone: {user?.phone}
        </p>
        <Link href="/dashboard/apply"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
          style={{ background: "#00C896", color: "#013220" }}>
          Start BIMA application <ArrowRight size={16} />
        </Link>
      </div>

      {/* Status card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">Your application status</p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#FFFBEB" }}>
            <Clock size={22} style={{ color: "#D97706" }} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-slate-900">No application yet</p>
            <p className="text-sm text-slate-500">You haven't submitted a BIMA application yet. Start one below.</p>
          </div>
          <Link href="/dashboard/apply"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold hover:opacity-90 flex-shrink-0"
            style={{ background: "#0B4F6C" }}>
            Apply now <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Quick actions */}
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">Quick actions</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {quickActions.map(({ href, icon: Icon, label, desc, color, bg }) => (
          <Link key={href} href={href}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow group">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: bg }}>
              <Icon size={22} style={{ color }} />
            </div>
            <p className="font-bold text-slate-900 text-sm mb-1">{label}</p>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{desc}</p>
            <span className="text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color }}>
              Get started <ArrowRight size={12} />
            </span>
          </Link>
        ))}
      </div>

    </div>
  );
}
