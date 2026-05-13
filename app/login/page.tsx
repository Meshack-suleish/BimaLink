"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, User, Phone, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanPhone = phone.trim();

    if (!username.trim() || !cleanPhone) {
      setError("Please enter your username and phone number.");
      return;
    }

    setError("");
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    login({ username: username.trim(), phone: cleanPhone });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#F4F7FA" }}>
      <div className="hidden lg:flex flex-col justify-between w-2/5 p-12 text-white"
        style={{ background: "linear-gradient(160deg,#0B4F6C 0%,#084060 50%,#065F46 100%)" }}>

        <div>
          <h2 className="text-3xl font-bold mb-4 leading-tight" style={{ fontFamily: "Sora,sans-serif" }}>
            Welcome back.
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.75)" }}>
            Login to access your dashboard and donate from your account. Your profile, application status, and giving history stay in one place.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex gap-3 items-start">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,200,150,0.2)" }}>
                <User size={16} style={{ color: "#00C896" }} />
              </div>
              <div>
                <p className="font-semibold text-sm">Account access</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>Sign in and manage your donations and applications in one place.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,200,150,0.2)" }}>
                <Phone size={16} style={{ color: "#00C896" }} />
              </div>
              <div>
                <p className="font-semibold text-sm">Payment updates</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>Use your verified phone number for SMS confirmation and progress alerts.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#0B4F6C" }}>
              <Shield size={18} color="white" />
            </div>
            <span className="font-bold text-lg" style={{ fontFamily: "Sora,sans-serif", color: "#0B4F6C" }}>BimaLink</span>
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: "Sora,sans-serif" }}>Login to your account</h1>
            <p className="text-sm text-slate-500">Enter your username and phone number to continue to your dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Username</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={username} onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. amina_juma"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                  style={{ borderColor: username ? "#0B4F6C" : "#E2E8F0" }} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Phone number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0712 345 678"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                  style={{ borderColor: phone ? "#0B4F6C" : "#E2E8F0" }} />
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#0B4F6C] text-white font-semibold text-sm hover:opacity-90 transition-all"
              disabled={submitting}>
              Continue to dashboard <ArrowRight size={16} />
            </button>

            <p className="text-center text-sm text-slate-500">
              Don’t have an account yet? <Link href="/signup" className="font-semibold text-[#0B4F6C]">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

