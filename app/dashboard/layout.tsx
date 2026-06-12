import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { MobileNav } from "@/components/dashboard/mobile-nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-50/40">
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar />
        <main className="px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pb-10">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
