"use client";

import { signIn } from "next-auth/react";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const errorParam = searchParams?.get("error");
    if (errorParam) {
      if (errorParam === "CredentialsSignin") {
        setError("Invalid email or password.");
      } else {
        setError("Authentication failed. Please check your credentials.");
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError("Please fill in both email and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: cleanEmail,
        password: cleanPassword,
        callbackUrl: "/dashboard",
      });

      if (!res || res.error) {
        setError("Invalid email or password.");
        setLoading(false);
      } else {
        // Success: Use window.location.replace to cleanly navigate without leaving login in history
        window.location.replace("/dashboard");
      }
    } catch (err: any) {
      console.error("Login submission error:", err);
      setError("Unable to connect to server. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-neutral-200">
      <div className="text-center mb-8">
        <Link href="/" className="inline-block mb-4">
          <span className="font-display font-bold text-2xl text-evergreen-900 tracking-tight">
            Growth<span className="text-brass-400">ora</span>
          </span>
        </Link>
        <h1 className="text-2xl font-bold text-ink mb-2">Dashboard Login</h1>
        <p className="text-sm text-neutral-600">Enter your credentials to access the internal dashboard.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
          <input
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 outline-none focus:border-evergreen-700 focus:ring-1 focus:ring-evergreen-700 text-neutral-900"
            placeholder="admin@growthoraadvisory.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 pr-11 outline-none focus:border-evergreen-700 focus:ring-1 focus:ring-evergreen-700 text-neutral-900"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-evergreen-900 px-4 py-3 text-sm font-semibold text-white hover:bg-evergreen-800 disabled:opacity-70 transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Signing In...</span>
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F7F1] px-4 py-8">
      <Suspense fallback={
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-evergreen-900" />
        </div>
      }>
        <LoginForm />
      </Suspense>
    </div>
  );
}

