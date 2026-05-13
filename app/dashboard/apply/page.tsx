"use client";
import { useState } from "react";
import { Shield, CheckCircle, XCircle, ArrowRight, Lock, Building2, ChevronRight } from "lucide-react";

type Step = "form" | "loading" | "eligible" | "ineligible" | "provider" | "insurance-selection" | "success";

const PROVIDERS = [
  { name: "NHIF", full: "National Health Insurance Fund", icon: Building2, color: "#1D4ED8", bg: "#EFF6FF" },
];

const INSURANCES = [
  { name: "Toto Afya", price: 150000, description: "Basic health coverage package" },
  { name: "Tarangire Afya", price: 168000, description: "Comprehensive health coverage package" },
];

function StepIndicator({ current }: { current: number }) {
  const steps = ["Verify NIDA", "Eligibility check", "Choose provider", "Select insurance", "Confirmed"];
  return (
    <div className="flex items-center gap-0 mb-10">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
                ${done ? "text-white" : active ? "text-white" : "text-slate-400 bg-slate-100"}`}
                style={done || active ? { background: "#0B4F6C" } : {}}>
                {done ? <CheckCircle size={16} /> : i + 1}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${active ? "text-[#0B4F6C]" : "text-slate-400"}`}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 mb-4" style={{ background: done ? "#0B4F6C" : "#E2E8F0" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ApplyPage() {
  const [step, setStep] = useState<Step>("form");
  const [nida, setNida] = useState("");
  const [provider, setProvider] = useState("");
  const [selectedInsurance, setSelectedInsurance] = useState("");
  const [loadingMsg, setLoadingMsg] = useState("");
  const [providerLoading, setProviderLoading] = useState(false);
  const [ineligibilityReason, setIneligibilityReason] = useState<"invalid-nida" | "other">("other");

  const stepIndex: Record<Step, number> = { form: 0, loading: 0, eligible: 1, ineligible: 1, provider: 2, "insurance-selection": 3, success: 4 };

  const runCheck = (eligible: boolean) => {
    setStep("loading");
    const msgs = ["Contacting NIDA API…", "Fetching identity records…", "Checking insurance status…", "Verifying eligibility group…"];
    let i = 0;
    setLoadingMsg(msgs[0]);
    const iv = setInterval(() => {
      i++;
      if (i < msgs.length) setLoadingMsg(msgs[i]);
      else { clearInterval(iv); setStep(eligible ? "eligible" : "ineligible"); }
    }, 750);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: "#00C896" }}>Beneficiary application</p>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Apply for BIMA support</h1>
        <p className="text-slate-500">Complete the verification process to join the community health insurance funding queue.</p>
      </div>

      <StepIndicator current={stepIndex[step]} />

      {/* FORM */}
      {step === "form" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Verify your identity</h2>
          <p className="text-slate-500 text-sm mb-8">Enter your NIDA number. We will automatically fetch your personal details and insurance status.</p>

          <div className="mb-6">
            <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">NIDA Number</label>
            <input value={nida} onChange={e => setNida(e.target.value)}
              placeholder="e.g. 19901234567890123456"
              className="w-full px-4 py-3.5 rounded-xl border-2 text-sm font-mono outline-none transition-colors"
              style={{ borderColor: nida ? "#0B4F6C" : "#E2E8F0" }}
              maxLength={20} />
            <p className="text-xs text-slate-400 mt-2">Your 20-digit national identification number issued by NIDA Tanzania</p>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-8" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
            <Lock size={16} style={{ color: "#D97706" }} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm" style={{ color: "#92400E" }}>Your data is fetched securely from NIDA and is never stored on our servers without your consent.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => {
              if (nida.length !== 20) {
                setIneligibilityReason("invalid-nida");
                setStep("ineligible");
              } else {
                runCheck(true);
              }
            }}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90"
              style={{ background: "#0B4F6C" }}>
              Verify my identity <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* LOADING */}
      {step === "loading" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full border-4 border-slate-100 mb-6"
            style={{ borderTopColor: "#0B4F6C", animation: "spin 0.8s linear infinite" }} />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Verifying identity</h2>
          <p className="text-slate-500 text-sm">{loadingMsg}</p>
          <div className="w-full max-w-xs mt-8 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: "70%", background: "linear-gradient(90deg,#0B4F6C,#00C896)", animation: "pulse 1.5s ease-in-out infinite" }} />
          </div>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}

      {/* ELIGIBLE */}
      {step === "eligible" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#ECFDF5" }}>
              <CheckCircle size={28} style={{ color: "#059669" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">NIDA verified successfully</h2>
              <p className="text-sm text-slate-500">Identity confirmed — records matched</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-100 mb-6">
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-400" style={{ background: "#F8FAFC" }}>Personal information (from NIDA)</div>
            {[
              ["Full name", "Amina Hassan Juma"],
              ["Date of birth", "12 March 1990"],
              ["Region", "Dodoma"],
              ["Gender", "Female"],
              ["Eligible group", "✓ Confirmed"],
              ["Insurance status", "Not insured"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between items-center px-4 py-3 border-t border-slate-100 text-sm">
                <span className="text-slate-500">{label}</span>
                <span className={`font-semibold ${value === "✓ Confirmed" ? "text-emerald-600" : value === "Not insured" ? "text-amber-600" : "text-slate-900"}`}>{value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ background: "#ECFDF5", border: "1px solid #A7F3D0" }}>
            <CheckCircle size={16} style={{ color: "#059669" }} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm" style={{ color: "#065F46" }}>You qualify for community BIMA support. Please select your preferred insurance provider below.</p>
          </div>

          <button onClick={() => setStep("provider")}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all"
            style={{ background: "#059669" }}>
            Continue to provider selection <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* INELIGIBLE */}
      {step === "ineligible" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#FEF2F2" }}>
            <XCircle size={36} style={{ color: "#DC2626" }} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Not eligible</h2>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            {ineligibilityReason === "invalid-nida"
              ? "The NIDA number you entered is invalid. Please check and try again."
              : "Your NIDA record shows you already have an active insurance subscription, or you are not in an eligible group."
            }
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-8 text-left" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
            <XCircle size={16} style={{ color: "#DC2626" }} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm" style={{ color: "#991B1B" }}>
              {ineligibilityReason === "invalid-nida"
                ? <><strong>Invalid NIDA format:</strong> NIDA numbers must be exactly 20 digits long.</>
                : <><strong>Insurance status: Active — NHIF.</strong> Only uninsured people in eligible groups can receive BIMA funds.</>
              }
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a href="/dashboard/donate" className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm hover:opacity-90"
              style={{ background: "#0B4F6C" }}>
              Donate to help others
            </a>
            <button onClick={() => setStep("form")} className="flex-1 py-3.5 rounded-xl font-semibold text-sm border-2 hover:bg-slate-50"
              style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
              Try again
            </button>
          </div>
        </div>
      )}

      {/* INSURANCE SELECTION */}
      {step === "insurance-selection" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Select your insurance package</h2>
          <p className="text-slate-500 text-sm mb-6">Choose the health insurance package that best fits your needs. BIMA will cover the full cost.</p>

          <div className="flex flex-col gap-3 mb-6">
            {INSURANCES.map(({ name, price, description }) => (
              <button key={name} onClick={() => { setSelectedInsurance(name); setStep("success"); }}
                className="flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all hover:border-[#0B4F6C] hover:shadow-sm"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="flex-1">
                  <p className="font-bold text-slate-900">{name}</p>
                  <p className="text-sm text-slate-500">{description}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg" style={{ color: "#0B4F6C" }}>TZS {price.toLocaleString()}/=</p>
                  <p className="text-xs text-slate-400">per year</p>
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#ECFDF5", border: "1px solid #A7F3D0" }}>
            <CheckCircle size={16} style={{ color: "#059669" }} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm" style={{ color: "#065F46" }}>BIMA community funds will cover 100% of the selected insurance premium. No payment required from you.</p>
          </div>
        </div>
      )}

      {/* CHOOSE PROVIDER */}
      {step === "provider" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Choose your insurance provider</h2>
          <p className="text-slate-500 text-sm mb-6">Funds will be sent directly to your chosen provider. No cash involved.</p>

          {providerLoading ? (
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center">
              <div className="w-16 h-16 rounded-full border-4 border-slate-100 mx-auto mb-6"
                style={{ borderTopColor: "#0B4F6C", animation: "spin 0.8s linear infinite" }} />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Checking subscription status</h3>
              <p className="text-slate-500">Verifying your NHIF subscription in the background. You will be redirected automatically when complete.</p>
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 mb-6">
                {PROVIDERS.map(({ name, full, icon: Icon, color, bg }) => (
                  <button key={name} onClick={() => {
                    setProvider(name);
                    setProviderLoading(true);
                    window.setTimeout(() => {
                      setProviderLoading(false);
                      setStep("insurance-selection");
                    }, 900);
                  }}
                    className="flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all hover:border-[#0B4F6C] hover:shadow-sm"
                    style={{ borderColor: "#E2E8F0" }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                      <Icon size={24} style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-900">{name}</p>
                      <p className="text-sm text-slate-500">{full}</p>
                    </div>
                    <ChevronRight size={18} className="text-slate-400" />
                  </button>
                ))}
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
                <Shield size={16} style={{ color: "#1D4ED8" }} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm" style={{ color: "#1E40AF" }}>BimaLink pays the provider directly on your behalf when funds are available in the queue.</p>
              </div>
            </>
          )}
        </div>
      )}

      {/* SUCCESS */}
      {step === "success" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#ECFDF5" }}>
            <CheckCircle size={44} style={{ color: "#059669" }} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Application submitted!</h2>
          <p className="text-slate-500 mb-8">Your request has been added to the BIMA community funding queue.</p>

          <div className="rounded-xl overflow-hidden border border-slate-100 mb-6 text-left">
            {[
              ["Beneficiary", "Amina Hassan Juma"],
              ["Provider", provider],
              ["Insurance Package", selectedInsurance],
              ["Premium Amount", `TZS ${INSURANCES.find(i => i.name === selectedInsurance)?.price.toLocaleString()}/=`],
              ["Status", "Awaiting funding"],
              ["Reference", "BIMA-2025-00341"],
              ["Submitted", new Date().toLocaleDateString("en-TZ", { day: "numeric", month: "long", year: "numeric" })],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between items-center px-4 py-3 border-t first:border-0 border-slate-100 text-sm">
                <span className="text-slate-500">{label}</span>
                <span className={`font-semibold ${label === "Status" ? "text-amber-600" : label === "Reference" ? "font-mono text-xs text-slate-700" : label === "Premium Amount" ? "text-emerald-600" : "text-slate-900"}`}>{value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl mb-6 text-left" style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
            <Shield size={16} style={{ color: "#1D4ED8" }} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm" style={{ color: "#1E40AF" }}>When sufficient community funds are collected, payment for your <strong>{selectedInsurance}</strong> package will go directly to <strong>{provider}</strong>. You will receive an SMS confirmation.</p>
          </div>

          <a href="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90" style={{ background: "#0B4F6C" }}>
            Back to home
          </a>
        </div>
      )}
    </div>
  );
}
