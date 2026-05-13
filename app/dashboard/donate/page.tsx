"use client";
import { useState } from "react";
import { Heart, ShieldCheck, ArrowRight, Users, Clock, User } from "lucide-react";

type Step = "form" | "confirm" | "success";

const INSURANCES = [
  { name: "Toto Afya", price: 150000, description: "Basic health coverage package", priceDisplay: "150,000" },
  { name: "Tarangire Afya", price: 168000, description: "Comprehensive health coverage package", priceDisplay: "168,000" },
];

const PAY_METHODS = ["M-Pesa", "Tigo Pesa", "Airtel Money", "Bank transfer"];

const QUEUE = [
  { name: "Amina Hassan Juma", gender: "Female", region: "Dodoma", package: "Toto Afya", ref: "BIMA-2025-00341" },
  { name: "Juma Salim Mwamba", gender: "Male", region: "Mwanza", package: "Tarangire Afya", ref: "BIMA-2025-00338" },
  { name: "Fatuma Ali Omar", gender: "Female", region: "Arusha", package: "Toto Afya", ref: "BIMA-2025-00335" },
  { name: "Bakari Said Kombo", gender: "Male", region: "Dar es Salaam", package: "Toto Afya", ref: "BIMA-2025-00332" },
  { name: "Zainab Musa Ally", gender: "Female", region: "Morogoro", package: "Tarangire Afya", ref: "BIMA-2025-00329" },
  { name: "Hassan Rashid Ntuli", gender: "Male", region: "Tanga", package: "Toto Afya", ref: "BIMA-2025-00326" },
  { name: "Mariamu John Kessy", gender: "Female", region: "Kilimanjaro", package: "Toto Afya", ref: "BIMA-2025-00323" },
];

export default function DonatePage() {
  const [step, setStep] = useState<Step>("form");
  const [selectedInsurance, setSelectedInsurance] = useState(INSURANCES[0].name);
  const [payMethod, setPayMethod] = useState("M-Pesa");
  const [phone, setPhone] = useState("");
  const [showFullQueue, setShowFullQueue] = useState(false);

  const insurance = INSURANCES.find(i => i.name === selectedInsurance) ?? INSURANCES[0];
  const displayAmt = `TZS ${insurance.priceDisplay}/=`;
  const currentBeneficiary = QUEUE.find(b => b.package === selectedInsurance) ?? QUEUE[0];
  const totalQueue = QUEUE.length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="mb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#00C896" }}>Give back</p>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Donate to the BIMA fund</h1>
        <p className="text-slate-500 max-w-xl mx-auto">100% of your donation goes directly to verified insurance providers on behalf of eligible beneficiaries. Zero processing fees.</p>
      </div>

      {/* Queue banner */}
      <div className="rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)" }}>
        <div className="flex items-center gap-3 text-white">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(0,200,150,0.2)" }}>
            <Users size={22} style={{ color: "#00C896" }} />
          </div>
          <div>
            <p className="font-bold text-lg" style={{ fontFamily: "Sora,sans-serif" }}>
              {totalQueue} people waiting in the queue
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
              Your donation funds the next verified beneficiary directly
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full flex-shrink-0"
          style={{ background: "rgba(0,200,150,0.2)", color: "#00C896", border: "1px solid rgba(0,200,150,0.3)" }}>
          <Clock size={13} /> Updated live
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Left — form */}
        <div className="md:col-span-2 flex flex-col gap-6">

          {step === "form" && (
            <>
              {/* Insurance selection */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                  Select insurance package to fund
                </label>
                <div className="flex flex-col gap-3">
                  {INSURANCES.map(({ name, description, priceDisplay }) => {
                    const active = selectedInsurance === name;
                    return (
                      <button key={name} onClick={() => setSelectedInsurance(name)}
                        className="flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all hover:shadow-sm"
                        style={{ borderColor: active ? "#0B4F6C" : "#E2E8F0", background: active ? "#F0F6FF" : "white" }}>
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                            style={{ borderColor: active ? "#0B4F6C" : "#CBD5E1" }}>
                            {active && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#0B4F6C" }} />}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{name}</p>
                            <p className="text-xs text-slate-500">{description}</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <p className="font-bold text-base" style={{ color: "#0B4F6C" }}>TZS {priceDisplay}/=</p>
                          <p className="text-xs text-slate-400">per year</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-400 mt-3">
                  The selected package price will be the amount charged from your account.
                </p>
              </div>

              {/* Current beneficiary + queue */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Current beneficiary</p>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: "#ECFDF5", color: "#065F46" }}>#1 in queue</span>
                </div>

                {/* First person highlight */}
                <div className="flex items-center gap-4 p-4 rounded-xl mb-5"
                  style={{ background: "linear-gradient(135deg,#F0F6FF,#F0FDF9)", border: "1px solid #BFDBFE" }}>
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl"
                    style={{ background: "#0B4F6C" }}>
                    {currentBeneficiary.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 text-base">{currentBeneficiary.name}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <User size={11} />{currentBeneficiary.gender}
                      </span>
                      <span className="text-xs text-slate-300">•</span>
                      <span className="text-xs text-slate-500">{currentBeneficiary.region}</span>
                      <span className="text-xs text-slate-300">•</span>
                      <span className="text-xs text-slate-500">{currentBeneficiary.package}</span>
                    </div>
                    <p className="text-xs font-mono text-slate-400 mt-1">{currentBeneficiary.ref}</p>
                  </div>
                  <span className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ background: "#FEF3C7", color: "#92400E" }}>Awaiting funds</span>
                </div>

              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Payment method</label>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {PAY_METHODS.map(m => (
                    <button key={m} onClick={() => setPayMethod(m)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium border-2 transition-all text-left ${payMethod === m ? "text-white" : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"}`}
                      style={payMethod === m ? { background: "#0B4F6C", borderColor: "#0B4F6C" } : {}}>
                      {m}
                    </button>
                  ))}
                </div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Phone number</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                  placeholder="e.g. 0712 345 678"
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                  style={{ borderColor: phone ? "#0B4F6C" : "#E2E8F0" }} />
                <p className="text-xs text-slate-400 mt-1.5">You will receive a payment prompt on this number</p>
              </div>

              <button onClick={() => setStep("confirm")}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold transition-all hover:opacity-90"
                style={{ background: "#059669", fontSize: "15px" }}>
                <Heart size={18} /> Donate {displayAmt}
              </button>
            </>
          )}

          {/* CONFIRM */}
          {step === "confirm" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Confirm your donation</h2>
              <p className="text-sm text-slate-500 mb-6">Your donation will fund the insurance premium for the next beneficiary in queue.</p>

              <div className="flex items-center gap-3 p-4 rounded-xl mb-6"
                style={{ background: "#F0F6FF", border: "1px solid #BFDBFE" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold"
                  style={{ background: "#0B4F6C" }}>
                  {currentBeneficiary.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">You are funding</p>
                  <p className="font-bold text-slate-900 text-sm">{currentBeneficiary.name}</p>
                  <p className="text-xs text-slate-500">{currentBeneficiary.gender} · {currentBeneficiary.region}</p>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-100 mb-6">
                {[
                  ["Insurance package", insurance.name],
                  ["Package description", insurance.description],
                  ["Payment via", payMethod],
                  ["Phone number", phone || "0712 345 678"],
                  ["Processing fee", "TZS 0"],
                  ["Total charged", displayAmt],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between items-center px-4 py-3 border-t first:border-0 border-slate-100 text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className={`font-semibold text-right max-w-xs ${label === "Total charged" ? "text-emerald-600 text-base" : label === "Processing fee" ? "text-emerald-500" : "text-slate-900"}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl mb-6"
                style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
                <ShieldCheck size={16} style={{ color: "#1D4ED8" }} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm" style={{ color: "#1E40AF" }}>
                  100% of your donation goes directly to <strong>NHIF</strong> on behalf of <strong>{currentBeneficiary.name}</strong>. BimaLink charges zero overhead.
                </p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep("success")}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-90"
                  style={{ background: "#059669" }}>
                  Confirm & pay <ArrowRight size={16} />
                </button>
                <button onClick={() => setStep("form")}
                  className="flex-1 py-3.5 rounded-xl font-semibold text-sm border-2 hover:bg-slate-50"
                  style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                  Go back
                </button>
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {step === "success" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#ECFDF5" }}>
                <Heart size={44} style={{ color: "#059669" }} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Thank you!</h2>
              <p className="text-slate-500 mb-1">
                {displayAmt} will be sent directly to <strong>NHIF</strong> for <strong>{currentBeneficiary.name}</strong>&apos;s {insurance.name} package.
              </p>
              <p className="text-sm text-slate-400 mb-8">{currentBeneficiary.gender} · {currentBeneficiary.region}</p>

              <div className="rounded-xl overflow-hidden border border-slate-100 mb-6 text-left">
                {[
                  ["Beneficiary funded", currentBeneficiary.name],
                  ["Insurance package", insurance.name],
                  ["Amount paid", displayAmt],
                  ["Reference", "DON-2025-08811"],
                  ["Status", "Confirmed"],
                  ["Remaining in queue", `${totalQueue - 1} people`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between items-center px-4 py-3 border-t first:border-0 border-slate-100 text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className={`font-semibold ${label === "Reference" ? "font-mono text-xs" : label === "Status" || label === "Amount paid" ? "text-emerald-600" : "text-slate-900"}`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => setStep("form")}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm border-2 hover:bg-slate-50"
                  style={{ borderColor: "#E2E8F0", color: "#0B4F6C" }}>
                  <Heart size={16} /> Donate again
                </button>
                <a href="/" className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-90"
                  style={{ background: "#0B4F6C" }}>
                  Back to home
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-4">

          <div className="rounded-2xl p-6 text-white" style={{ background: "linear-gradient(135deg,#0B4F6C,#065F46)" }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C896" }}>Fund stats</p>
            {[
              ["1,284", "Beneficiaries funded"],
              ["TSh 48M", "Total raised"],
              [String(totalQueue), "In queue now"],
              ["100%", "Goes to providers"],
            ].map(([num, lbl]) => (
              <div key={lbl} className="flex justify-between items-center py-2.5 border-b last:border-0 text-sm"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                <span style={{ color: "rgba(255,255,255,0.7)" }}>{lbl}</span>
                <span className="font-bold">{num}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}