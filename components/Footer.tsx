import Link from "next/link";
import { Shield, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#0B4F6C" }}>
              <Shield size={18} color="white" />
            </div>
            <span className="text-white font-bold text-xl" style={{ fontFamily: "Sora, sans-serif" }}>BimaLink</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
            A community-powered platform that funds health insurance for vulnerable groups across Tanzania.
            Every shilling donated goes directly to a verified insurance provider.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-white font-semibold text-sm mb-4">Platform</p>
          <div className="flex flex-col gap-2 text-sm">
            {[
              { href: "/how-it-works", label: "How it works" },
              { href: "/apply", label: "Apply for BIMA" },
              { href: "/donate", label: "Donate" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-white transition-colors">{label}</Link>
            ))}
          </div>
        </div>

        {/* Providers */}
        <div>
          <p className="text-white font-semibold text-sm mb-4">Insurance providers</p>
          <div className="flex flex-col gap-2 text-sm">
            {["NHIF", "Jubilee Insurance", "AAR Insurance"].map(p => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2026 BimaLink prototype.</p>
          <p className="flex items-center gap-1">Made for Tanzania</p>
        </div>
      </div>
    </footer>
  );
}
