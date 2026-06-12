"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Eye, EyeOff, ArrowRight, KeyRound, AlertTriangle, Sparkles, Store } from "lucide-react";

const PASSPHRASES = ["ohp-admin", "ohp", "admin", "superadmin"];

export function SuperAdminForm() {
  const router = useRouter();
  const [pass, setPass] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pass) return;
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    const ok = PASSPHRASES.includes(pass.trim().toLowerCase());
    if (!ok) {
      setError("Wrong passphrase. Try again.");
      setLoading(false);
      return;
    }

    try {
      sessionStorage.setItem("ohp.superAdmin", "true");
    } catch {}
    router.push("/dashboard");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
      style={{
        boxShadow:
          "0 20px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 0 rgba(255,255,255,0.05)",
      }}
    >
      <div className="mb-6 flex items-start gap-4">
        <motion.div
          initial={{ rotate: -8, scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", damping: 14, delay: 0.1 }}
          className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-pop"
        >
          <Shield className="h-6 w-6 text-white" strokeWidth={2.5} />
          <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-butter-400">
            <KeyRound className="h-2 w-2 text-ink-950" strokeWidth={3} />
          </span>
        </motion.div>
        <div>
          <span className="inline-block rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-300">
            Internal
          </span>
          <h1 className="mt-1 font-display text-2xl font-black text-white">
            Super Admin
          </h1>
          <p className="text-xs text-white/50">
            Owner backdoor — bypasses customer auth.
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">
            Passphrase
          </label>
          <div
            className={`group flex h-12 items-center gap-2 rounded-2xl border bg-white/[0.04] px-4 transition-all ${
              error
                ? "border-red-400/60"
                : "border-white/10 focus-within:border-brand-400/80 focus-within:bg-white/[0.06]"
            }`}
          >
            <KeyRound className="h-4 w-4 shrink-0 text-white/40 group-focus-within:text-brand-300" />
            <input
              autoFocus
              type={show ? "text" : "password"}
              autoComplete="off"
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                if (error) setError(null);
              }}
              placeholder="••••••••••"
              className="h-full w-full bg-transparent font-mono text-[15px] tracking-[0.3em] text-white placeholder:tracking-wider placeholder:text-white/30 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="grid h-7 w-7 place-items-center rounded-full text-white/40 transition hover:bg-white/10 hover:text-white/80"
              tabIndex={-1}
            >
              {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-300"
              >
                <AlertTriangle className="h-3 w-3" />
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <button
          type="submit"
          disabled={loading || !pass}
          className="group flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-bold text-white shadow-pop transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" style={{ animationDelay: "0.15s" }} />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" style={{ animationDelay: "0.3s" }} />
              <span className="ml-1">Verifying</span>
            </>
          ) : (
            <>
              Enter dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <div className="rounded-xl border border-butter-400/20 bg-butter-400/[0.04] p-3 text-[11px] text-butter-200/80">
          <p className="font-semibold text-butter-300">Demo mode hint</p>
          <p className="mt-0.5 leading-relaxed text-white/50">
            Any of these work:{" "}
            <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-white/90">
              ohp-admin
            </code>{" "}
            ·{" "}
            <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-white/90">
              admin
            </code>
            . Swap for a real passphrase before deploying.
          </p>
        </div>
      </form>

      {/* Super-admin shortcut: spin up a real store with no email/OTP */}
      <div className="mt-5">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/30">
          <div className="h-px flex-1 bg-white/10" />
          admin shortcut
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <Link
          href="/onboarding"
          onClick={() => {
            try {
              sessionStorage.setItem("ohp.superAdmin", "true");
            } catch {}
          }}
          className="group mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-brand-400/40 hover:bg-white/[0.06]"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-pop">
            <Store className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 text-sm font-bold text-white">
              Start a free trial
              <Sparkles className="h-3 w-3 text-brand-300" />
            </span>
            <span className="block text-[11px] text-white/50">
              No email · create &amp; test a store end-to-end
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>

        <Link
          href="/super-admin/stores"
          className="group mt-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-brand-400/40 hover:bg-white/[0.06]"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
            <Store className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-white">All stores</span>
            <span className="block text-[11px] text-white/50">
              Monitor every store on the platform
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>
      </div>
    </motion.div>
  );
}
