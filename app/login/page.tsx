import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "./login-form";

export const metadata = { title: "Log in — ohp" };

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-brand-50 via-white to-butter-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 animate-blob rounded-full bg-brand-200/50 blur-3xl" />
        <div
          className="absolute -bottom-40 -right-40 h-96 w-96 animate-blob rounded-full bg-butter-200/60 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-5 py-8">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink-600 transition hover:bg-white/60 hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <div className="flex flex-1 flex-col justify-center py-8">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-700 shadow-pop">
              <span className="text-2xl font-black text-white">o</span>
              <div className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full bg-butter-300" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-black tracking-tight text-ink-900">
              Welcome to ohp
            </h1>
            <p className="mt-2 text-[15px] text-ink-600">
              Sign in with your phone number. It's fast.
            </p>
          </div>

          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-xs text-ink-500">
          By continuing you agree to our{" "}
          <a className="underline" href="#">Terms</a> &{" "}
          <a className="underline" href="#">Privacy Policy</a>.
        </p>
      </div>
    </main>
  );
}
