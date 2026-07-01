import { Clock, MapPin } from "lucide-react";
import type { FooterConfig } from "@/lib/storefront-theme";
import type { DemoStore } from "@/lib/demo/data";

export function StoreFooter({
  config,
  store,
}: {
  config: FooterConfig;
  store: DemoStore;
}) {
  const showHours = (config.showHours ?? true) && store.hours;
  const showAddress = (config.showAddress ?? true) && store.address;
  const showSocials = (config.showSocials ?? true);
  const hasAnything = showHours || showAddress || config.text || (showSocials && (store.whatsappNumber || store.instagramHandle || store.facebookHandle));
  if (!hasAnything) return null;

  return (
    <footer className="mt-16 border-t border-ink-100 bg-ink-50/60">
      <div className="container-page py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {showAddress && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
                <MapPin className="h-3.5 w-3.5" /> Find us
              </p>
              <p className="mt-2 text-sm text-ink-700 whitespace-pre-line">{store.address}</p>
            </div>
          )}
          {showHours && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
                <Clock className="h-3.5 w-3.5" /> Hours
              </p>
              <p className="mt-2 text-sm text-ink-700 whitespace-pre-line">{store.hours}</p>
            </div>
          )}
          {showSocials && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Reach us</p>
              <div className="mt-2 space-y-1 text-sm text-ink-700">
                {store.whatsappNumber && (
                  <a
                    href={`https://wa.me/${store.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-ink-900"
                  >
                    WhatsApp · {store.whatsappNumber}
                  </a>
                )}
                {store.instagramHandle && (
                  <a
                    href={`https://instagram.com/${store.instagramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-ink-900"
                  >
                    Instagram · @{store.instagramHandle}
                  </a>
                )}
                {store.facebookHandle && (
                  <a
                    href={`https://facebook.com/${store.facebookHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-medium hover:text-ink-900"
                  >
                    Facebook · /{store.facebookHandle}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-ink-100 pt-4 text-xs text-ink-500 sm:flex-row">
          <p>{config.text || `© ${new Date().getFullYear()} ${store.name}`}</p>
          <p>
            powered by <span className="font-bold text-ink-700">ohp</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
