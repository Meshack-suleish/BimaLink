import Link from "next/link";
import { Shield, CheckCircle, Heart, Building2, Users, Lock, ArrowRight, Database, Wifi, CreditCard } from "lucide-react";

const beneficiarySteps = [
  { icon: Shield, title: "Enter your NIDA number", desc: "Your 20-digit national ID is the only thing you need. No forms, no paperwork, no manual data entry.", color: "#0B4F6C", bg: "#EFF6FF" },
  { icon: Database, title: "NIDA API verification", desc: "BimaLink contacts the NIDA API in real time to fetch your personal details name, date of birth, region, and eligible group status.", color: "#7C3AED", bg: "#F5F3FF" },
  { icon: Wifi, title: "Insurance status check", desc: "We simultaneously query insurance provider databases to confirm you have no active health insurance subscription.", color: "#D97706", bg: "#FFFBEB" },
  { icon: CheckCircle, title: "Eligibility confirmed", desc: "If you are uninsured and belong to an eligible group, your application is accepted. If not, you are kindly informed why.", color: "#059669", bg: "#ECFDF5" },
  { icon: Building2, title: "Choose your provider", desc: "Select from verified insurance providers NHIF, Jubilee Insurance, or AAR Insurance. Your preference is recorded.", color: "#1D4ED8", bg: "#EFF6FF" },
  { icon: Heart, title: "Funded by the community", desc: "Your application joins the queue. When sufficient community funds are available, BimaLink pays your premium directly to the provider. You receive an SMS confirmation.", color: "#DC2626", bg: "#FEF2F2" },
];

const donorSteps = [
  { icon: Heart, title: "Choose amount", desc: "Donate health Insurance based on health insurance type you select and its amount  .", color: "#DC2626", bg: "#FEF2F2" },
  { icon: CreditCard, title: "Select payment method", desc: "Pay via M-Pesa, Tigo Pesa, Airtel Money, or bank transfer. You receive a payment prompt directly on your phone.", color: "#0B4F6C", bg: "#EFF6FF" },
  { icon: CheckCircle, title: "Instant confirmation", desc: "Once payment is confirmed, your donation is added to the BimaLink community fund immediately.", color: "#059669", bg: "#ECFDF5" },
  { icon: Building2, title: "Direct to providers", desc: "BimaLink distributes funds directly to insurance providers on behalf of verified beneficiaries in the queue no cash ever changes hands.", color: "#1D4ED8", bg: "#EFF6FF" },
];

const faqs = [
  { q: "Who qualifies as an eligible group?", a: "Eligible groups include low-income households, elderly individuals, persons with disabilities, orphans, and other vulnerable populations as defined by the Ministry of Health Tanzania." },
  { q: "How is the NIDA verification done?", a: "BimaLink connects to the NIDA (National Identification Authority) API to fetch your details in real time using your 20-digit national ID number. No data is stored without your consent." },
  { q: "What happens to my money as a donor?", a: "100% of your donation goes into the BimaLink community fund. Funds are disbursed directly to insurance providers on behalf of verified beneficiaries. BimaLink charges zero overhead." },
  { q: "How long does the queue take?", a: "Queue wait times depend on the current fund balance and number of applicants. The dashboard shows the live queue size and fund status at all times." },
  { q: "Can I choose which provider my donation supports?", a: "Yes. When donating, you can direct your funds to a specific insurance provider (NHIF, Jubilee, or AAR) or leave it as 'any beneficiary in queue'." },
  { q: "Is this a real service?", a: "This is a prototype built for an innovation competition. It demonstrates the concept, user flows, and system design. Real API integrations would be built in the production version." },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#00C896" }}>The process</p>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">How BimaLink works</h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">From a NIDA number to active health insurance automated, transparent, and community-powered.</p>
      </div>

      {/* Two paths */}
      <div className="grid md:grid-cols-2 gap-12 mb-20">

        {/* Beneficiary flow */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#EFF6FF" }}>
              <Users size={22} style={{ color: "#1D4ED8" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">For beneficiaries</h2>
              <p className="text-sm text-slate-500">Applying for BIMA support</p>
            </div>
          </div>
          <div className="flex flex-col gap-0">
            {beneficiarySteps.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <div key={title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 z-10" style={{ background: bg }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  {i < beneficiarySteps.length - 1 && <div className="w-0.5 flex-1 my-1" style={{ background: "#E2E8F0" }} />}
                </div>
                <div className="pb-8">
                  <p className="font-bold text-slate-900 mb-1">{title}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/apply" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all"
            style={{ background: "#0B4F6C" }}>
            Apply now <ArrowRight size={16} />
          </Link>
        </div>

        {/* Donor flow */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#FEF2F2" }}>
              <Heart size={22} style={{ color: "#DC2626" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">For donors</h2>
              <p className="text-sm text-slate-500">Contributing to the fund</p>
            </div>
          </div>
          <div className="flex flex-col gap-0">
            {donorSteps.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <div key={title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 z-10" style={{ background: bg }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  {i < donorSteps.length - 1 && <div className="w-0.5 flex-1 my-1" style={{ background: "#E2E8F0" }} />}
                </div>
                <div className="pb-8">
                  <p className="font-bold text-slate-900 mb-1">{title}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/donate/choose" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-all"
            style={{ background: "#00C896", color: "#013220" }}>
            <Heart size={16} /> Donate now
          </Link>
        </div>
      </div>

      {/* Trust pillars */}
      <div className="rounded-2xl p-10 mb-20" style={{ background: "#F4F7FA" }}>
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Why trust BimaLink?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Lock, title: "NIDA-backed verification", desc: "Identity and eligibility are verified directly from the government NIDA database — no manual documents, no fraud risk.", color: "#0B4F6C", bg: "#EFF6FF" },
            { icon: Building2, title: "Direct to providers", desc: "No cash ever passes through BimaLink. Funds go from donor mobile money directly to the insurance provider's account.", color: "#059669", bg: "#ECFDF5" },
            { icon: CheckCircle, title: "Full transparency", desc: "Every donation and disbursement is publicly logged on the Fund Status page. Anyone can verify where the money went.", color: "#7C3AED", bg: "#F5F3FF" },
          ].map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: bg }}>
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>


      {/* CTA */}
      <div className="rounded-2xl p-10 text-center text-white" style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)" }}>
        <h2 className="text-2xl font-bold mb-3">Ready to get started?</h2>
        <p className="mb-8" style={{ color: "rgba(255,255,255,0.75)" }}>Whether you need coverage or want to give — BimaLink connects you to the community.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/apply" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm border-2 text-white hover:bg-white hover:text-slate-900 transition-all"
            style={{ borderColor: "rgba(255,255,255,0.4)" }}>
            Apply for BIMA <ArrowRight size={16} />
          </Link>
          <Link href="/donate/choose" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm hover:opacity-90"
            style={{ background: "#00C896", color: "#013220" }}>
            <Heart size={16} /> Donate now
          </Link>
        </div>
      </div>

    </div>
  );
}
