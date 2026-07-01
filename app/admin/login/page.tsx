import { Shield, KeyRound, AlertTriangle, ArrowRight, User } from "lucide-react";
import { adminLogin } from "./actions";

export const metadata = {
  title: "Admin sign-in · ohp",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-brand-700/30 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-5 py-8">
        <div className="flex flex-1 flex-col justify-center">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="mb-6 flex items-start gap-4">
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-pop">
                <Shield className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="inline-block rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-300">
                  Internal
                </span>
                <h1 className="mt-1 font-display text-2xl font-black text-white">
                  Admin sign-in
                </h1>
                <p className="text-xs text-white/50">
                  Restricted area — authorized personnel only.
                </p>
              </div>
            </div>

            <form action={adminLogin} className="space-y-4">
              <input type="hidden" name="next" value={next || "/admin"} />

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">
                  Username
                </label>
                <div className="flex h-12 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 transition focus-within:border-brand-400/80 focus-within:bg-white/[0.06]">
                  <User className="h-4 w-4 shrink-0 text-white/40" />
                  <input
                    name="username"
                    type="text"
                    autoComplete="username"
                    autoFocus
                    required
                    placeholder="admin"
                    className="h-full w-full bg-transparent text-[15px] text-white placeholder:text-white/30 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">
                  Password
                </label>
                <div className="flex h-12 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 transition focus-within:border-brand-400/80 focus-within:bg-white/[0.06]">
                  <KeyRound className="h-4 w-4 shrink-0 text-white/40" />
                  <input
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="••••••••••"
                    className="h-full w-full bg-transparent font-mono text-[15px] tracking-[0.2em] text-white placeholder:tracking-wider placeholder:text-white/30 focus:outline-none"
                  />
                </div>
              </div>

              {error === "invalid" && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-red-300">
                  <AlertTriangle className="h-3 w-3" />
                  Wrong username or password.
                </p>
              )}

              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-bold text-white shadow-pop transition hover:brightness-110 active:scale-[0.98]"
              >
                Sign in
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <p className="text-center text-[10px] text-white/30">
                Credentials configured via <code className="font-mono">ADMIN_USERNAME</code> and{" "}
                <code className="font-mono">ADMIN_PASSWORD</code> environment variables.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
