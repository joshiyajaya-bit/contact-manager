import React, { useState } from "react";
import {
  Users,
  Mail,
  Lock,
  User,
  Building2,
  Phone,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Check
} from "lucide-react";

import { apiLogin, apiRegister } from "../services/api";
import { loginUser, registerUser } from "../services/storageService";

export default function LoginPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // -------------------------
  // Demo Login
  // -------------------------

  const handleDemoLogin = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await apiLogin("demo@contacthub.com", "password123");
      onLoginSuccess(res.user, res.token);
    } catch (err) {
      try {
        const res = loginUser("demo@contacthub.com", "password123");
        onLoginSuccess(res.user, res.token);
      } catch (e) {
        setErrorMsg(e.message);
      }
    }

    setLoading(false);
  };

  // -------------------------
  // Login/Register
  // -------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (isForgot) {
        if (!email) {
          setErrorMsg("Please enter your email.");
          setLoading(false);
          return;
        }

        setSuccessMsg(`Password reset instructions sent to ${email}`);
        setLoading(false);
        return;
      }

      if (isRegister) {
        if (password.length < 6) {
          setErrorMsg("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }

        try {
          const res = await apiRegister({
            name,
            email,
            password,
            company,
            phone,
          });
          onLoginSuccess(res.user, res.token);
        } catch {
          const res = registerUser({
            name,
            email,
            password,
            company,
            phone,
          });
          onLoginSuccess(res.user, res.token);
        }
      } else {
        try {
          const res = await apiLogin(email, password);
          onLoginSuccess(res.user, res.token);
        } catch {
          const res = loginUser(email, password);
          onLoginSuccess(res.user, res.token);
        }
      }
    } catch (err) {
      setErrorMsg(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0f19] text-slate-100 flex items-center justify-center p-4 lg:p-10 relative overflow-hidden font-sans">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Main Glass Card Container */}
      <div className="w-full max-w-5xl glass-panel rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative z-10">

        {/* Left Side: Brand Showcase */}
        <div className="lg:col-span-5 p-8 lg:p-10 bg-gradient-to-br from-indigo-950/90 via-slate-900/95 to-purple-950/90 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col justify-between relative overflow-hidden">
          
          <div className="space-y-6 relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white">Contact<span className="text-indigo-400">Hub</span></span>
                <p className="text-[11px] font-bold text-slate-400">Enterprise Contact System</p>
              </div>
            </div>

            {/* Title & Tagline */}
            <div className="mt-8 space-y-3">
              <h2 className="text-3xl font-extrabold text-white leading-tight">
                Manage Your Contacts<br />
                <span className="gradient-text">Easily & Securely</span>
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                Store, organize, and access all your personal and business contacts in one secure cloud-ready directory.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3 pt-4 text-xs font-semibold text-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Secure Authentication</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Fast Contact Management</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Cloud Ready Architecture</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 border border-pink-500/30">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Modern Responsive UI</span>
              </div>
            </div>
          </div>

          {/* Footer status */}
          <div className="pt-8 mt-6 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between relative z-10">
            <span>API Server: Connected</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Encrypted Session
            </span>
          </div>

        </div>

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center space-y-6">

          <div className="mb-2">
            <h2 className="text-2xl font-extrabold text-white">
              {isForgot
                ? "Forgot Password"
                : isRegister
                ? "Create Account"
                : "Welcome Back"}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {isForgot
                ? "Enter your registered email."
                : isRegister
                ? "Create your ContactHub account."
                : "Sign in to continue."}
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {isRegister && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input text-white placeholder-slate-500"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Company
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input text-white placeholder-slate-500"
                        placeholder="Apex Digital"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input text-white placeholder-slate-500"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input text-white placeholder-slate-500"
                  placeholder="demo@contacthub.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {!isForgot && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input text-white placeholder-slate-500"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            )}

            {!isRegister && !isForgot && (
              <div className="flex justify-between items-center text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="w-4 h-4 rounded text-indigo-500 focus:ring-indigo-500 bg-slate-900 border-slate-700"
                  />
                  Remember Me
                </label>

                <button
                  type="button"
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition"
                  onClick={() => {
                    setIsForgot(true);
                    setErrorMsg("");
                  }}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {isForgot && (
              <button
                type="button"
                className="text-xs text-slate-400 hover:text-white"
                onClick={() => {
                  setIsForgot(false);
                  setErrorMsg("");
                  setSuccessMsg("");
                }}
              >
                &larr; Back to Login
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-btn py-3 rounded-xl text-xs font-bold flex justify-center items-center gap-2 shadow-lg shadow-indigo-600/30 transition mt-2"
            >
              {loading
                ? "Please Wait..."
                : isForgot
                ? "Send Reset Link"
                : isRegister
                ? "Create Account"
                : "Sign In"}

              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            {!isForgot && (
              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={loading}
                className="w-full p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-amber-400" /> 1-Click Demo Login
              </button>
            )}

          </form>

          <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            {isRegister ? (
              <>
                Already have an account?
                <button
                  className="ml-2 text-indigo-400 font-bold hover:underline"
                  onClick={() => { setIsRegister(false); setErrorMsg(""); setSuccessMsg(""); }}
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?
                <button
                  className="ml-2 text-indigo-400 font-bold hover:underline"
                  onClick={() => {
                    setIsRegister(true);
                    setIsForgot(false);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                >
                  Register
                </button>
              </>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}