"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Lock, CheckCircle, AlertCircle, EyeOff, Eye, ArrowRight } from "lucide-react";

interface FormData {
  username: string;
  phone: string;
}

interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface Errors {
  [key: string]: string;
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState<FormData>({
    username: user?.username || "",
    phone: user?.phone || "",
  });
  const [password, setPassword] = useState<PasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleProfileChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handlePasswordChange = (field: keyof PasswordData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const validateProfile = (): boolean => {
    const newErrors: Errors = {};

    if (!profile.username.trim()) {
      newErrors.username = "Username is required";
    } else if (profile.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(profile.username.trim())) {
      newErrors.username = "Username can only contain letters, numbers and underscores";
    }

    const cleanPhone = profile.phone.replace(/\s/g, "");
    if (!cleanPhone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^(\+255|0)[67]\d{8}$/.test(cleanPhone)) {
      newErrors.phone = "Enter a valid Tanzanian phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = (): boolean => {
    const newErrors: Errors = {};

    if (!password.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!password.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (password.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    } else if (!/\d/.test(password.newPassword)) {
      newErrors.newPassword = "Password must contain at least one number";
    } else if (!/[A-Z]/.test(password.newPassword)) {
      newErrors.newPassword = "Password must contain at least one uppercase letter";
    }

    if (!password.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password.newPassword !== password.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateProfile()) return;

    setLoading(true);
    setSuccess("");
    await new Promise(r => setTimeout(r, 1000));
    updateUser({ username: profile.username.trim(), phone: profile.phone.trim() });
    setSuccess("Profile updated successfully!");
    setLoading(false);
    setTimeout(() => setSuccess(""), 3000);
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validatePassword()) return;

    setLoading(true);
    setSuccess("");
    await new Promise(r => setTimeout(r, 1500));
    setPassword({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setSuccess("Password changed successfully!");
    setLoading(false);
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Account Settings</h1>
        <p className="text-slate-500">Manage your profile information and account security.</p>
      </div>

      {success && (
        <div className="mb-6 p-4 rounded-xl border border-emerald-200 bg-emerald-50 flex items-start gap-3">
          <CheckCircle size={20} style={{ color: "#059669" }} className="flex-shrink-0 mt-0.5" />
          <p className="text-sm text-emerald-700">{success}</p>
        </div>
      )}

      <div className="grid gap-8">
        {/* Profile Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#EFF6FF" }}>
              <User size={20} style={{ color: "#0B4F6C" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Profile Information</h2>
              <p className="text-sm text-slate-500">Update your username and phone number.</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Username</label>
              <input value={profile.username} onChange={handleProfileChange("username")}
                placeholder="e.g. amina_juma"
                className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                style={{ borderColor: errors.username ? "#DC2626" : profile.username ? "#0B4F6C" : "#E2E8F0" }} />
              {errors.username && <p className="text-sm text-red-600 mt-1">{errors.username}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Phone Number</label>
              <input value={profile.phone} onChange={handleProfileChange("phone")}
                placeholder="e.g. 0712 345 678"
                className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                style={{ borderColor: errors.phone ? "#DC2626" : profile.phone ? "#0B4F6C" : "#E2E8F0" }} />
              {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#0B4F6C] text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"} <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Password Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "#FEF2F2" }}>
              <Lock size={20} style={{ color: "#DC2626" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Change Password</h2>
              <p className="text-sm text-slate-500">Update your password to keep your account secure.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Current Password</label>
              <div className="relative">
                <input type={showPasswords.current ? "text" : "password"}
                  value={password.currentPassword} onChange={handlePasswordChange("currentPassword")}
                  placeholder="Enter your current password"
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors pr-10"
                  style={{ borderColor: errors.currentPassword ? "#DC2626" : password.currentPassword ? "#0B4F6C" : "#E2E8F0" }} />
                <button type="button" onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.currentPassword && <p className="text-sm text-red-600 mt-1">{errors.currentPassword}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">New Password</label>
              <div className="relative">
                <input type={showPasswords.new ? "text" : "password"}
                  value={password.newPassword} onChange={handlePasswordChange("newPassword")}
                  placeholder="Enter your new password"
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors pr-10"
                  style={{ borderColor: errors.newPassword ? "#DC2626" : password.newPassword ? "#0B4F6C" : "#E2E8F0" }} />
                <button type="button" onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.newPassword && <p className="text-sm text-red-600 mt-1">{errors.newPassword}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Confirm Password</label>
              <div className="relative">
                <input type={showPasswords.confirm ? "text" : "password"}
                  value={password.confirmPassword} onChange={handlePasswordChange("confirmPassword")}
                  placeholder="Confirm your new password"
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors pr-10"
                  style={{ borderColor: errors.confirmPassword ? "#DC2626" : password.confirmPassword ? "#0B4F6C" : "#E2E8F0" }} />
                <button type="button" onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-sm text-red-600 mt-1">{errors.confirmPassword}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm border-2 hover:bg-slate-50 transition-all disabled:opacity-50"
              style={{ borderColor: "#E2E8F0", color: "#64748B" }}
            >
              {loading ? "Updating..." : "Update Password"} <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
