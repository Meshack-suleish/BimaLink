import { TrendingUp, Clock, Users, ShieldCheck, Building2, Activity } from "lucide-react";
import Link from "next/link";

const providers = [
  { name: "NHIF", full: "National Health Insurance Fund", icon: Building2, pct: 55, amount: "TSh 6.8M", beneficiaries: 714, color: "#1D4ED8", bg: "#EFF6FF" },
  { name: "Jubilee Insurance", full: "Private health coverage", icon: ShieldCheck, pct: 30, amount: "TSh 3.7M", beneficiaries: 390, color: "#059669", bg: "#ECFDF5" },
  { name: "AAR Insurance", full: "Comprehensive health plans", icon: Activity, pct: 15, amount: "TSh 1.9M", beneficiaries: 180, color: "#D97706", bg: "#FFFBEB" },
];

const recent = [
  { ref: "DON-2025-08811", provider: "NHIF", beneficiary: "A.H. Juma", amount: "TSh 20,000", date: "3 May 2025", status: "Disbursed" },
  { ref: "DON-2025-08799", provider: "AAR Insurance", beneficiary: "M.K. Salim", amount: "TSh 50,000", date: "3 May 2025", status: "Disbursed" },
  { ref: "DON-2025-08754", provider: "Jubilee Insurance", beneficiary: "F.A. Omar", amount: "TSh 10,000", date: "2 May 2025", status: "Disbursed" },
  { ref: "DON-2025-08701", provider: "NHIF", beneficiary: "Z.M. Hassan", amount: "TSh 30,000", date: "1 May 2025", status: "Disbursed" },
  { ref: "DON-2025-08654", provider: "NHIF", beneficiary: "B.J. Mwamba", amount: "TSh 15,000", date: "30 Apr 2025", status: "Disbursed" },
];

export default function FundPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: "#00C896" }}>Transparency</p>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Fund status</h1>
        <p className="text-slate-500 max-w-xl">Real-time overview of the BimaLink community fund. Every donation is tracked and publicly visible.</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { icon: TrendingUp, label: "Total raised", value: "TSh 12.45M", color: "#059669", bg: "#ECFDF5" },
          { icon: Users, label: "Beneficiaries funded", value: "1,284", color: "#1D4ED8", bg: "#EFF6FF" },
          { icon: Clock, label: "In queue", value: "47", color: "#D97706", bg: "#FFFBEB" },
          { icon: ShieldCheck, label: "To providers", value: "100%", color: "#7C3AED", bg: "#F5F3FF" },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: bg }}>
              <Icon size={20} style={{ color }} />
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-0.5" style={{ fontFamily: "Sora,sans-serif" }}>{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Monthly target */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-bold text-slate-900">May 2025 — Monthly target</p>
            <p className="text-sm text-slate-500">TSh 12,450,000 raised of TSh 20,000,000 goal</p>
          </div>
          <span className="text-2xl font-bold" style={{ color: "#059669", fontFamily: "Sora,sans-serif" }}>65%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full rounded-full" style={{ width: "65%", background: "linear-gradient(90deg,#0B4F6C,#00C896)" }} />
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>TSh 0</span>
          <span>Goal: TSh 20M</span>
        </div>
      </div>

      {/* Provider breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
        <h2 className="font-bold text-slate-900 text-lg mb-6">Disbursements by provider</h2>
        <div className="flex flex-col gap-6">
          {providers.map(({ name, full, icon: Icon, pct, amount, beneficiaries, color, bg }) => (
            <div key={name}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{name}</p>
                    <p className="font-bold text-sm" style={{ color }}>{pct}%</p>
                  </div>
                  <p className="text-xs text-slate-500">{full}</p>
                </div>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden mb-1.5">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{amount} disbursed</span>
                <span>{beneficiaries} beneficiaries</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-10">
        <h2 className="font-bold text-slate-900 text-lg mb-6">Recent disbursements</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {["Reference", "Provider", "Beneficiary", "Amount", "Date", "Status"].map(h => (
                  <th key={h} className="text-left py-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map(({ ref, provider, beneficiary, amount, date, status }) => (
                <tr key={ref} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-slate-500">{ref}</td>
                  <td className="py-3 px-3 font-medium text-slate-900">{provider}</td>
                  <td className="py-3 px-3 text-slate-600">{beneficiary}</td>
                  <td className="py-3 px-3 font-semibold" style={{ color: "#059669" }}>{amount}</td>
                  <td className="py-3 px-3 text-slate-500">{date}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: "#ECFDF5", color: "#065F46" }}>
                      {status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl p-8 text-center text-white" style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)" }}>
        <h2 className="text-2xl font-bold mb-2">Help us reach the monthly target</h2>
        <p className="mb-6" style={{ color: "rgba(255,255,255,0.75)" }}>47 people are waiting for funding. Your donation today changes a life.</p>
        <Link href="/donate/choose" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
          style={{ background: "#00C896", color: "#013220" }}>
          Donate now
        </Link>
      </div>
    </div>
  );
}
