"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { defaultCountry, type Country } from "./country-types";
import { OtpInput } from "./otp-input";

// Lazy: the country picker + framer-motion modal ship as their own chunk.
const CountryPicker = dynamic(() => import("./country-picker").then((m) => m.CountryPicker), {
  ssr: false,
  loading: () => (
    <button className="grid h-full min-w-[70px] place-items-center bg-ink-50 text-xs font-bold text-ink-700">
      {defaultCountry.flag} {defaultCountry.dial}
    </button>
  ),
});

type Step = "phone" | "otp";

export function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next") ?? "/dashboard";

  const [step, setStep] = React.useState<Step>("phone");
  const [country, setCountry] = React.useState<Country>(defaultCountry);
  const [phone, setPhone] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [resendIn, setResendIn] = React.useState(0);

  async function signInWithGoogle() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      toast.error("Google sign-in needs Supabase configured", {
        description: "Add NEXT_PUBLIC_SUPABASE_URL to your .env.local",
      });
      return;
    }
    setGoogleLoading(true);
    try {
      const supabase = createClient();
      const origin =
        typeof window !== "undefined"
          ? window.location.origin
          : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
          queryParams: { access_type: "offline", prompt: "consent" },
        },
      });
      if (error) throw error;
    } catch (err) {
      const e = friendlyAuthError(err instanceof Error ? err.message : String(err));
      toast.error(e.title, e.description ? { description: e.description } : undefined);
      setGoogleLoading(false);
    }
  }

  React.useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const fullPhone = `${country.dial}${phone.replace(/\D/g, "")}`;

  function friendlyAuthError(msg: string): { title: string; description?: string } {
    const m = msg.toLowerCase();
    if (m.includes("already registered") || m.includes("already been registered") || m.includes("user already") || m.includes("already exists")) {
      return {
        title: "This number is already in use",
        description: "Try signing in instead — no need to sign up again.",
      };
    }
    if (m.includes("invalid phone") || m.includes("phone_number_invalid")) {
      return { title: "That phone number looks wrong", description: "Include the country code (e.g. +961 …)" };
    }
    if (m.includes("rate limit") || m.includes("over_email_send_rate_limit") || m.includes("over_sms_send_rate_limit")) {
      return { title: "Too many attempts — try again in a minute" };
    }
    if (m.includes("invalid otp") || m.includes("token has expired") || m.includes("expired")) {
      return { title: "That code is wrong or expired", description: "Tap Resend to get a new one." };
    }
    if (m.includes("email not confirmed")) {
      return { title: "Check your email to confirm sign-up first" };
    }
    if (m.includes("email address is not authorized") || m.includes("signups not allowed")) {
      return { title: "Sign-ups are currently closed", description: "Ask the store owner for an invite." };
    }
    return { title: msg };
  }

  async function sendOtp() {
    if (phone.replace(/\D/g, "").length < 6) {
      toast.error("Please enter a valid phone number");
      return;
    }
    setLoading(true);
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        await new Promise((r) => setTimeout(r, 700));
        toast.success(`Code sent to ${fullPhone}`, { description: "Try 123456 in demo mode" });
        setStep("otp");
        setResendIn(30);
        return;
      }
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({ phone: fullPhone });
      if (error) throw error;
      toast.success(`Code sent to ${fullPhone}`);
      setStep("otp");
      setResendIn(30);
    } catch (err) {
      const e = friendlyAuthError(err instanceof Error ? err.message : String(err));
      toast.error(e.title, e.description ? { description: e.description } : undefined);
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    if (otp.length !== 6) return;
    setLoading(true);
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        await new Promise((r) => setTimeout(r, 700));
        if (otp !== "123456") throw new Error("Invalid code — try 123456 in demo mode");
        toast.success("Welcome to ohp!");
        router.push(next);
        return;
      }
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        phone: fullPhone,
        token: otp,
        type: "sms",
      });
      if (error) throw error;
      toast.success("Welcome to ohp!");
      router.push(next);
    } catch (err) {
      const e = friendlyAuthError(err instanceof Error ? err.message : String(err));
      toast.error(e.title, e.description ? { description: e.description } : undefined);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-ink-100 bg-white/80 p-7 shadow-card backdrop-blur-xl">
      <AnimatePresence mode="wait">
        {step === "phone" ? (
          <motion.div
            key="phone"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
          >
            <label className="mb-2 block text-sm font-semibold text-ink-800">
              Phone number
            </label>
            <div className="flex h-12 items-stretch overflow-hidden rounded-2xl border-2 border-ink-200 bg-white transition-all focus-within:border-brand-500 focus-within:shadow-ring hover:border-ink-300">
              <CountryPicker value={country} onChange={setCountry} />
              <div className="w-px bg-ink-100" />
              <input
                inputMode="tel"
                autoFocus
                placeholder="555 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendOtp()}
                className="h-full flex-1 bg-transparent px-3 text-[15px] tracking-wide text-ink-900 placeholder:text-ink-400 focus:outline-none"
              />
            </div>
            <p className="mt-2 text-xs text-ink-500">
              We'll send a 6-digit code via SMS.
            </p>
            <Button
              onClick={sendOtp}
              loading={loading}
              variant="brand"
              size="lg"
              className="mt-6 w-full"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Send code
            </Button>
            <div className="mt-5 flex items-center gap-3 text-xs text-ink-400">
              <div className="h-px flex-1 bg-ink-100" />
              <span>or</span>
              <div className="h-px flex-1 bg-ink-100" />
            </div>
            <div className="mt-5">
              <Button
                variant="outline"
                size="md"
                className="w-full"
                leftIcon={<GoogleIcon />}
                loading={googleLoading}
                onClick={signInWithGoogle}
              >
                Continue with Google
              </Button>
              <p className="mt-2 text-center text-[11px] text-ink-500">
                Verifies your email automatically.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="otp"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm text-ink-600">Enter the 6-digit code sent to</p>
            <p className="font-bold text-ink-900">{fullPhone}</p>
            <div className="mt-6">
              <OtpInput
                value={otp}
                onChange={(v) => {
                  setOtp(v);
                  if (v.length === 6) setTimeout(verifyOtp, 100);
                }}
              />
            </div>
            <Button
              onClick={verifyOtp}
              loading={loading}
              variant="brand"
              size="lg"
              className="mt-6 w-full"
              disabled={otp.length !== 6}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Verify & continue
            </Button>
            <div className="mt-5 flex items-center justify-between text-sm">
              <button
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                }}
                className="font-semibold text-ink-600 hover:text-ink-900"
              >
                ← Change number
              </button>
              <button
                onClick={sendOtp}
                disabled={resendIn > 0 || loading}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700 disabled:cursor-not-allowed disabled:text-ink-400"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 48 48">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34 5.1 29.3 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.2-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34 5.1 29.3 3 24 3c-7.6 0-14.3 4-17.7 11.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.2 0 9.9-2 13.5-5.3l-6.2-5.1c-2.1 1.6-4.6 2.4-7.3 2.4-5.2 0-9.7-3.3-11.3-8l-6.5 5C9.6 41 16.2 45 24 45z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.6l6.2 5.1c-.4.4 6.7-4.9 6.7-14.7 0-1.2-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}
