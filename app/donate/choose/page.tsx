"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Heart, UserPlus, LogIn, ShieldCheck } from "lucide-react";

export default function DonateChoicePage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) router.push("/dashboard/donate");
  }, [user, router]);

  if (user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 relative overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
        alt="Donate background"
        fill
        className="absolute inset-0 object-cover opacity-20"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#F4F7FA] via-transparent to-[#F4F7FA]" />
      <div className="max-w-4xl w-full grid gap-8 md:grid-cols-2 relative z-10">
        <Link href="/donate" className="block bg-white rounded-3xl border border-slate-200 p-10 shadow-sm transition hover:shadow-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#EFF6FF" }}>
              <Heart size={24} color="#059669" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">Donate as guest</p>
              <h1 className="text-2xl font-bold text-slate-900">Continue without Account</h1>
            </div>
          </div>
          <p className="text-sm text-slate-500 mb-8">No registration needed. Use the standard guest donation page and support the fund directly.</p>
          <div className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#00C896] text-[#013220] font-semibold text-sm hover:opacity-90 transition-all">
            <ShieldCheck size={18} /> Continue as guest
          </div>
        </Link>

        <div>
          <Link href="/signup" className="block bg-white rounded-3xl border border-slate-200 p-10 shadow-sm transition hover:shadow-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#EFF6FF" }}>
                <UserPlus size={24} color="#0B4F6C" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">Donate with an account</p>
                <h1 className="text-2xl font-bold text-slate-900">Continue with an Acount</h1>
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-8">Sign up to access your dashboard, track donations, and make giving easier next time.</p>
            <div className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#0B4F6C] text-white font-semibold text-sm hover:opacity-90 transition-all">
              <LogIn size={18} /> Create account
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
