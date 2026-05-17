import Image from "next/image";
import Link from "next/link";
import { Shield, Heart, Users, ArrowRight, CheckCircle, Building2, ShieldCheck, Activity, TrendingUp, Lock } from "lucide-react";

const steps = [
  { icon: Shield, title: "Verify with NIDA", desc: "Enter your national ID number. We automatically fetch your identity and confirm you belong to an eligible group.", step: "01" },
  { icon: CheckCircle, title: "Insurance check", desc: "We verify in real-time that you have no active health insurance subscription. No manual paperwork needed.", step: "02" },
  { icon: Heart, title: "Join the queue", desc: "Your application enters the funding queue. Community donors fund your premium directly.", step: "03" },
  { icon: Building2, title: "Provider payment", desc: "Once funds are available, BimaLink pays your insurance provider directly. You get an SMS confirmation.", step: "04" },
];

const providers = [
  { name: "NHIF", full: "National Health Insurance Fund", icon: Building2, color: "#1D4ED8", bg: "#EFF6FF" },
  { name: "Jubilee Insurance", full: "Private health coverage", icon: ShieldCheck, color: "#059669", bg: "#ECFDF5" },
  { name: "AAR Insurance", full: "Comprehensive health plans", icon: Activity, color: "#D97706", bg: "#FFFBEB" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0B4F6C 0%,#084060 55%,#065F46 100%)" }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 80%, #00C896 0%, transparent 50%), radial-gradient(circle at 80% 20%, #1A7FA8 0%, transparent 50%)" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Community<br />
                <span style={{ color: "#00C896" }}>Health Insurance,</span><br />
                funding Platform
              </h1>
              <p className="text-lg text-slate-300 mb-10 max-w-xl leading-relaxed">
                BimaLink connects uninsured Tanzanians from eligible groups with community donors.
                Funds go directly to insurance providers, no middlemen, no cash handling.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ background: "#00C896", color: "#013220" }}>
                  Apply for BIMA support <ArrowRight size={18} />
                </Link>
                <Link href="/donate/choose"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border-2 text-white transition-all hover:bg-white hover:text-slate-900"
                  style={{ borderColor: "rgba(255,255,255,0.4)" }}>
                  <Heart size={18} /> Donate now
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
                alt="Community members supporting each other through health insurance"
                width={720}
                height={620}
                className="object-cover w-full h-full"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>


      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#00C896" }}>The process</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Simplified Work flow</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">From NIDA verification to insurance activation fully automated, fully transparent.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, title, desc, step }) => (
            <div key={step} className="relative bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-5xl font-black mb-4 select-none" style={{ color: "#F1F5F9", fontFamily: "Sora,sans-serif" }}>{step}</p>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#0B4F6C" }}>
                <Icon size={20} color="white" />
              </div>
              <h3 className="font-bold text-base mb-2 text-slate-900">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline" style={{ color: "#0B4F6C" }}>
            Learn more about the process <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── TWO PATHS ─────────────────────────────────────────── */}
      <section style={{ background: "#F4F7FA" }} className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#00C896" }}>Join BimaLink</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Who are you?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Beneficiary card */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: "#EFF6FF" }}>
                <Users size={28} style={{ color: "#1D4ED8" }} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">I need health insurance</h3>
              <p className="text-slate-500 mb-6 leading-relaxed flex-1">
                You belong to a vulnerable or eligible group and have no active health insurance.
                Apply using your NIDA number — we handle the rest.
              </p>
              <ul className="flex flex-col gap-2 mb-8">
                {["NIDA-based identity verification", "Automatic insurance status check", "Direct provider enrollment"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle size={16} style={{ color: "#059669" }} className="flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90"
                style={{ background: "#0B4F6C" }}>
                Apply for BIMA support <ArrowRight size={16} />
              </Link>
            </div>

            {/* Donor card */}
            <div className="rounded-2xl p-8 border flex flex-col" style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)", borderColor: "transparent" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(0,200,150,0.2)" }}>
                <Heart size={28} style={{ color: "#00C896" }} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">I want to donate</h3>
              <p className="mb-6 leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.75)" }}>
                Join hundreds of donors funding health insurance for those who need it most.
                Every shilling goes directly to a verified insurance provider.
              </p>
              <ul className="flex flex-col gap-2 mb-8">
                {["Zero processing fees", "Pay via M-Pesa, Tigo Pesa & more", "Real-time fund transparency"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                    <CheckCircle size={16} style={{ color: "#00C896" }} className="flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/donate/choose"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: "#00C896", color: "#013220" }}>
                <Heart size={16} /> Donate now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROVIDERS ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">

          <div className="mb-12 overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
              alt="Diverse group working together for community healthcare"
              width={1200}
              height={500}
              className="object-cover w-full h-full"
              unoptimized
            />
          </div>
          
        {/* <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#00C896" }}>Our partners</p>
          <h2 className="text-3xl font-bold text-slate-900">Insurance providers</h2>
          <p className="text-slate-500 mt-3">Funds are disbursed directly to these verified providers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {providers.map(({ name, full, icon: Icon, color, bg }) => (
            <div key={name} className="bg-white border border-slate-100 rounded-2xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                <Icon size={28} style={{ color }} />
              </div>
              <div>
                <p className="font-bold text-slate-900">{name}</p>
                <p className="text-sm text-slate-500">{full}</p>
              </div>
            </div>
          ))}
        </div> */}
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-3xl px-8 py-14 text-center text-white" style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)" }}>
          <TrendingUp size={40} className="mx-auto mb-4" style={{ color: "#00C896" }} />
          <h2 className="text-3xl font-bold mb-3">Ready to make a difference?</h2>
          <p className="text-slate-300 mb-8 max-w-md mx-auto">Join the BimaLink community — whether you need coverage or want to help others get it.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/donate/choose" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
              style={{ background: "#00C896", color: "#013220" }}>
              <Heart size={16} /> Donate today
            </Link>
            <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm border-2 text-white transition-all hover:bg-white hover:text-slate-900"
              style={{ borderColor: "rgba(255,255,255,0.4)" }}>
              Apply for coverage <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
