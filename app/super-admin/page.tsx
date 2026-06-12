import { SuperAdminForm } from "./form";

export const metadata = {
  title: "Super Admin · ohp",
  robots: { index: false, follow: false },
};

export default function SuperAdminPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-brand-700/30 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="absolute inset-0 bg-noise opacity-[0.04]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-5 py-8">
        <div className="flex flex-1 flex-col justify-center">
          <SuperAdminForm />
        </div>
        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-white/30">
          Restricted area · authorized personnel only
        </p>
      </div>
    </main>
  );
}
