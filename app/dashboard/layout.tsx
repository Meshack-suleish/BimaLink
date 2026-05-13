"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard, FileText, Heart, Settings, ChevronRight
} from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import DashboardFooter from "@/components/DashboardFooter";

const sideLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/apply", label: "Apply for BIMA", icon: FileText },
  { href: "/dashboard/donate", label: "Donate", icon: Heart },
  { href: "/dashboard/profile", label: "Settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F7FA" }}>
      {/* Header */}
      <DashboardHeader />

      {/* Main content area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm flex-shrink-0 h-[calc(100vh-64px)] overflow-y-auto sticky top-16">
          {/* Nav links */}
          <nav className="flex flex-col gap-1 p-4 flex-1">
            {sideLinks.map(({ href, label, icon: Icon, exact }) => (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                  ${isActive(href, exact)
                    ? "text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
                style={isActive(href, exact) ? { background: "#0B4F6C" } : {}}>
                <Icon size={18} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {isActive(href, exact) && <ChevronRight size={16} className="opacity-70 flex-shrink-0" />}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto flex flex-col h-[calc(100vh-64px)]">
          <div className="flex-1">
            {children}
          </div>
          <DashboardFooter />
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 flex shadow-lg">
        {sideLinks.map(({ href, label, icon: Icon, exact }) => (
          <Link key={href} href={href}
            className={`flex-1 flex flex-col items-center py-3 gap-1 text-xs font-medium transition-colors
              ${isActive(href, exact) ? "text-[#0B4F6C]" : "text-slate-400 hover:text-slate-600"}`}>
            <Icon size={22} />
            <span>{label.split(" ")[0]}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
