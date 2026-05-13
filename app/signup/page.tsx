"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Eye, EyeOff, CheckCircle, AlertCircle, Phone, User, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface FormData {
  username: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface Errors {
  username?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "At least 8 characters", ok: password.length >= 8 },
    { label: "Contains a number", ok: /\d/.test(password) },
    { label: "Contains uppercase letter", ok: /[A-Z]/.test(password) },
    { label: "Contains special character", ok: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter(c => c.ok).length;
  const colors = ["#E2E8F0", "#DC2626", "#F59E0B", "#3B82F6", "#059669"];
  const labels = ["", "Weak", "Fair", "Good", "Strong"];

  if (!password) return null;

  return (
    <div className="mt-3">
      <div className="flex gap-1 mb-2">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
            style={{ background: i <= score ? colors[score] : "#E2E8F0" }} />
        ))}
      </div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium" style={{ color: colors[score] }}>{labels[score]}</span>
      </div>
      <div className="flex flex-col gap-1">
        {checks.map(({ label, ok }) => (
          <div key={label} className="flex items-center gap-1.5 text-xs">
            <CheckCircle size={11} style={{ color: ok ? "#059669" : "#CBD5E1" }} />
            <span style={{ color: ok ? "#059669" : "#94A3B8" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState<FormData>({ username: "", phone: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Errors = {};

    // Username
    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    } else if (form.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(form.username.trim())) {
      newErrors.username = "Username can only contain letters, numbers and underscores";
    }

    // Phone
    const cleanPhone = form.phone.replace(/\s/g, "");
    if (!cleanPhone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^(\+255|0)[67]\d{8}$/.test(cleanPhone)) {
      newErrors.phone = "Enter a valid Tanzanian phone number (e.g. 0712 345 678)";
    }

    // Password
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/\d/.test(form.password)) {
      newErrors.password = "Password must contain at least one number";
    } else if (!/[A-Z]/.test(form.password)) {
      newErrors.password = "Password must contain at least one uppercase letter";
    }

    // Confirm password
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    // Simulate account creation delay
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
    // Log user in and redirect to dashboard after short delay
    setTimeout(() => {
      login({ username: form.username.trim(), phone: form.phone.trim() });
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#F4F7FA" }}>

      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-2/5 p-12 text-white"
        style={{ background: "linear-gradient(160deg,#0B4F6C 0%,#084060 50%,#065F46 100%)" }}>


        <div>
          <h2 className="text-3xl font-bold mb-4 leading-tight" style={{ fontFamily: "Sora,sans-serif" }}>
            Your health coverage<br />starts here
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.75)" }}>
            Create an account to apply for community-funded health insurance. Verified through NIDA, funded by fellow citizens.
          </p>

          <div className="flex flex-col gap-4">
            {[
              { icon: Shield, title: "NIDA-verified identity", desc: "Your identity is confirmed via the national database" },
              { icon: CheckCircle, title: "No paperwork needed", desc: "Everything is done digitally — fast and secure" },
              { icon: Phone, title: "SMS notifications", desc: "Get updates on your application status via SMS" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,200,150,0.2)" }}>
                  <Icon size={16} style={{ color: "#00C896" }} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#0B4F6C" }}>
              <Shield size={18} color="white" />
            </div>
            <span className="font-bold text-lg" style={{ fontFamily: "Sora,sans-serif", color: "#0B4F6C" }}>BimaLink</span>
          </div>

          {!submitted ? (
            <>
              <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: "Sora,sans-serif" }}>Create your account</h1>
                <p className="text-sm text-slate-500">Fill in your details to get started. It only takes a minute.</p>
              </div>

              <div className="flex flex-col gap-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                {/* Username */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Username</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={form.username} onChange={set("username")}
                      placeholder="e.g. amina_juma"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors bg-white"
                      style={{ borderColor: errors.username ? "#DC2626" : form.username ? "#0B4F6C" : "#E2E8F0" }} />
                  </div>
                  {errors.username && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-red-600">
                      <AlertCircle size={11} /> {errors.username}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Active phone number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={form.phone} onChange={set("phone")}
                      placeholder="e.g. 0712 345 678"
                      type="tel"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors bg-white"
                      style={{ borderColor: errors.phone ? "#DC2626" : form.phone ? "#0B4F6C" : "#E2E8F0" }} />
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">Must be an active Tanzanian number (Vodacom, Tigo, Airtel)</p>
                  {errors.phone && (
                    <p className="flex items-center gap-1 mt-1 text-xs text-red-600">
                      <AlertCircle size={11} /> {errors.phone}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={form.password} onChange={set("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="w-full pl-10 pr-10 py-3 rounded-xl border-2 text-sm outline-none transition-colors bg-white"
                      style={{ borderColor: errors.password ? "#DC2626" : form.password ? "#0B4F6C" : "#E2E8F0" }} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-red-600">
                      <AlertCircle size={11} /> {errors.password}
                    </p>
                  )}
                  <PasswordStrength password={form.password} />
                </div>

                {/* Confirm password */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Confirm password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={form.confirmPassword} onChange={set("confirmPassword")}
                      type={showConfirm ? "text" : "password"}
                      placeholder="Repeat your password"
                      className="w-full pl-10 pr-10 py-3 rounded-xl border-2 text-sm outline-none transition-colors bg-white"
                      style={{ borderColor: errors.confirmPassword ? "#DC2626" : form.confirmPassword && form.confirmPassword === form.password ? "#059669" : form.confirmPassword ? "#DC2626" : "#E2E8F0" }} />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {form.confirmPassword && form.confirmPassword === form.password && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-emerald-600">
                      <CheckCircle size={11} /> Passwords match
                    </p>
                  )}
                  {errors.confirmPassword && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs text-red-600">
                      <AlertCircle size={11} /> {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <button onClick={handleSubmit} disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  style={{ background: "#0B4F6C" }}>
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account…
                    </>
                  ) : "Create account & continue"}
                </button>

                <p className="text-center text-xs text-slate-500">
                  Already have an account?{" "}
                  <Link href="/dashboard" className="font-semibold hover:underline" style={{ color: "#0B4F6C" }}>
                    Go to dashboard
                  </Link>
                </p>
              </div>
            </>
          ) : (
            /* Success state */
            <div className="text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#ECFDF5" }}>
                <CheckCircle size={44} style={{ color: "#059669" }} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: "Sora,sans-serif" }}>Account created!</h2>
              <p className="text-slate-500 text-sm mb-1">Welcome, <strong>{form.username}</strong>.</p>
              <p className="text-slate-400 text-sm">Redirecting you to your dashboard…</p>
              <div className="mt-6 flex justify-center">
                <div className="w-6 h-6 border-2 border-slate-200 border-t-[#0B4F6C] rounded-full animate-spin" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
