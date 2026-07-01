import { Phone, Mail, MapPin } from "lucide-react";
import type { ContactConfig } from "@/lib/storefront-theme";
import type { DemoStore } from "@/lib/demo/data";

export function ContactBlock({ config, store }: { config: ContactConfig; store: DemoStore }) {
  if (!config.showContactBlock) return null;
  const hasPhone = !!config.phone;
  const hasEmail = !!config.email;
  const hasMap = !!config.mapsUrl;
  const hasAddress = !!store.address;
  if (!hasPhone && !hasEmail && !hasMap && !hasAddress) return null;

  return (
    <section className="container-page mt-12">
      <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
        Get in touch
      </h2>
      <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          {hasPhone && (
            <a href={`tel:${config.phone}`} className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 transition hover:shadow-card">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100"><Phone className="h-4 w-4" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Phone</p>
                <p className="text-sm font-bold text-ink-900">{config.phone}</p>
              </div>
            </a>
          )}
          {hasEmail && (
            <a href={`mailto:${config.email}`} className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 transition hover:shadow-card">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100"><Mail className="h-4 w-4" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Email</p>
                <p className="text-sm font-bold text-ink-900">{config.email}</p>
              </div>
            </a>
          )}
          {hasAddress && (
            <div className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100"><MapPin className="h-4 w-4" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Address</p>
                <p className="text-sm font-bold text-ink-900 whitespace-pre-line">{store.address}</p>
              </div>
            </div>
          )}
        </div>
        {hasMap && (
          <div className="aspect-square overflow-hidden rounded-2xl border border-ink-100">
            <iframe
              src={config.mapsUrl}
              title="Map"
              loading="lazy"
              className="h-full w-full"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
