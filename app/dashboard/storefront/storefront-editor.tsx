"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  Palette,
  Megaphone,
  Type,
  LayoutGrid,
  Settings as SettingsIcon,
  Info,
  MapPin,
  Clock,
  Image as ImageIcon,
  Search,
  Eye,
  Sparkles,
  ShoppingBag,
  Award,
  Star,
  Truck,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  BarChart3,
  Phone,
  Globe,
  Mail,
  Trash2,
  Plus,
  Newspaper,
  Heart,
  Video,
  ImagePlus,
  ShieldAlert,
  Cookie,
  Timer,
  ListChecks,
  Tag,
  Code2,
  Menu as MenuIcon,
  Camera,
  Instagram,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select } from "@/components/ui/select";
import { saveStorefrontTheme } from "@/app/dashboard/actions";
import {
  defaultTheme,
  PRESET_THEMES,
  FONT_OPTIONS,
  type StorefrontTheme,
  type StorefrontLayout,
  type CardStyle,
  type ProductSort,
  type FontFamily,
} from "@/lib/storefront-theme";
import { cn } from "@/lib/utils";

export interface StorefrontEditorInitial {
  name: string;
  slug: string;
  emoji: string;
  logoUrl: string;
  coverImageUrl: string;
  themeColor: string;
  themeGradient: string;
  description: string;
  about: string;
  hours: string;
  address: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  telegram: string;
  theme: StorefrontTheme;
}

export function StorefrontEditor({ initial }: { initial: StorefrontEditorInitial }) {
  const router = useRouter();
  const [tab, setTab] = React.useState("branding");

  const [logoUrl, setLogoUrl] = React.useState(initial.logoUrl);
  const [coverImageUrl, setCoverImageUrl] = React.useState(initial.coverImageUrl);
  const [themeColor, setThemeColor] = React.useState(initial.themeColor);
  const [themeGradient, setThemeGradient] = React.useState(initial.themeGradient);

  const [theme, setTheme] = React.useState<StorefrontTheme>(initial.theme ?? defaultTheme);

  const [about, setAbout] = React.useState(initial.about);
  const [hours, setHours] = React.useState(initial.hours);
  const [address, setAddress] = React.useState(initial.address);

  const [saving, setSaving] = React.useState(false);

  const patch = <K extends keyof StorefrontTheme>(k: K, v: StorefrontTheme[K]) =>
    setTheme((t) => ({ ...t, [k]: v }));

  async function save() {
    setSaving(true);
    const res = await saveStorefrontTheme({
      logoUrl,
      coverImageUrl,
      themeColor,
      themeGradient,
      about,
      hours,
      address,
      theme: { ...theme, themeColor, themeGradient, logoUrl, coverImageUrl },
    });
    setSaving(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    toast.success("Storefront updated");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="w-full overflow-x-auto no-scrollbar">
          <TabsTrigger value="branding"><Palette className="h-3.5 w-3.5" /> Brand</TabsTrigger>
          <TabsTrigger value="header"><Award className="h-3.5 w-3.5" /> Header</TabsTrigger>
          <TabsTrigger value="announcement"><Megaphone className="h-3.5 w-3.5" /> Banner</TabsTrigger>
          <TabsTrigger value="hero"><Type className="h-3.5 w-3.5" /> Hero</TabsTrigger>
          <TabsTrigger value="layout"><LayoutGrid className="h-3.5 w-3.5" /> Layout</TabsTrigger>
          <TabsTrigger value="cards"><Sparkles className="h-3.5 w-3.5" /> Cards</TabsTrigger>
          <TabsTrigger value="behavior"><Eye className="h-3.5 w-3.5" /> Display</TabsTrigger>
          <TabsTrigger value="promo"><Truck className="h-3.5 w-3.5" /> Promo</TabsTrigger>
          <TabsTrigger value="about"><Info className="h-3.5 w-3.5" /> About</TabsTrigger>
          <TabsTrigger value="faq"><HelpCircle className="h-3.5 w-3.5" /> FAQ</TabsTrigger>
          <TabsTrigger value="testimonials"><MessageSquare className="h-3.5 w-3.5" /> Reviews</TabsTrigger>
          <TabsTrigger value="policies"><ShieldCheck className="h-3.5 w-3.5" /> Policies</TabsTrigger>
          <TabsTrigger value="contact"><Phone className="h-3.5 w-3.5" /> Contact</TabsTrigger>
          <TabsTrigger value="newsletter"><Newspaper className="h-3.5 w-3.5" /> Newsletter</TabsTrigger>
          <TabsTrigger value="footer"><MapPin className="h-3.5 w-3.5" /> Footer</TabsTrigger>
          <TabsTrigger value="nav"><MenuIcon className="h-3.5 w-3.5" /> Nav</TabsTrigger>
          <TabsTrigger value="gallery"><Camera className="h-3.5 w-3.5" /> Gallery</TabsTrigger>
          <TabsTrigger value="video"><Video className="h-3.5 w-3.5" /> Video</TabsTrigger>
          <TabsTrigger value="trust"><ShieldCheck className="h-3.5 w-3.5" /> Trust</TabsTrigger>
          <TabsTrigger value="featured"><Star className="h-3.5 w-3.5" /> Featured</TabsTrigger>
          <TabsTrigger value="labels"><Tag className="h-3.5 w-3.5" /> Labels</TabsTrigger>
          <TabsTrigger value="fields"><ListChecks className="h-3.5 w-3.5" /> Order form</TabsTrigger>
          <TabsTrigger value="popups"><Timer className="h-3.5 w-3.5" /> Popups</TabsTrigger>
          <TabsTrigger value="compliance"><ShieldAlert className="h-3.5 w-3.5" /> Compliance</TabsTrigger>
          <TabsTrigger value="instagram"><Instagram className="h-3.5 w-3.5" /> Instagram</TabsTrigger>
          <TabsTrigger value="seo"><Search className="h-3.5 w-3.5" /> SEO</TabsTrigger>
          <TabsTrigger value="analytics"><BarChart3 className="h-3.5 w-3.5" /> Tracking</TabsTrigger>
          <TabsTrigger value="locale"><Globe className="h-3.5 w-3.5" /> Locale</TabsTrigger>
          <TabsTrigger value="advanced"><Code2 className="h-3.5 w-3.5" /> Advanced</TabsTrigger>
        </TabsList>

        {/* BRANDING */}
        <TabsContent value="branding">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ImageIcon className="h-4 w-4" /> Logo, cover &amp; brand</CardTitle>
                <p className="mt-1 text-sm text-ink-500">Public image URLs (Imgur, Cloudinary, any CDN).</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Logo URL</Label>
                  <Input placeholder="https://i.imgur.com/your-logo.png" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
                  {logoUrl && (
                    <div className="mt-2 inline-block rounded-2xl border border-ink-100 p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={logoUrl} alt="" className="h-16 w-16 rounded-xl object-cover" />
                    </div>
                  )}
                </div>
                <div>
                  <Label>Cover image URL</Label>
                  <Input placeholder="https://images.unsplash.com/..." value={coverImageUrl} onChange={(e) => setCoverImageUrl(e.target.value)} />
                  {coverImageUrl && (
                    <div className="mt-2 overflow-hidden rounded-2xl border border-ink-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={coverImageUrl} alt="" className="h-32 w-full object-cover" />
                    </div>
                  )}
                </div>
                <div>
                  <Label>Cover video URL (MP4 / WebM)</Label>
                  <Input
                    placeholder="https://example.com/cover.mp4"
                    value={theme.coverVideoUrl ?? ""}
                    onChange={(e) => patch("coverVideoUrl", e.target.value)}
                  />
                  <p className="mt-1 text-xs text-ink-500">Plays muted on loop. Takes priority over cover image.</p>
                </div>
                <div>
                  <Label>Favicon URL</Label>
                  <Input
                    placeholder="https://example.com/favicon.ico"
                    value={theme.seo.faviconUrl ?? ""}
                    onChange={(e) => patch("seo", { ...theme.seo, faviconUrl: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Social share image (Open Graph)</Label>
                  <Input
                    placeholder="https://example.com/og.png"
                    value={theme.seo.ogImageUrl ?? ""}
                    onChange={(e) => patch("seo", { ...theme.seo, ogImageUrl: e.target.value })}
                  />
                  <p className="mt-1 text-xs text-ink-500">1200×630 is ideal. Shows in WhatsApp/Slack/Twitter previews.</p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>Color &amp; theme</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Accent color</Label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="h-10 w-12 cursor-pointer rounded-xl border border-ink-200" />
                      <Input value={themeColor} onChange={(e) => setThemeColor(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>Gradient</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {PRESET_THEMES.map((p) => (
                        <button key={p.id} type="button" onClick={() => { setThemeGradient(p.gradient); setThemeColor(p.color); }}
                          className={cn("overflow-hidden rounded-xl border-2 p-1.5 text-left transition", themeGradient === p.gradient ? "border-ink-900" : "border-ink-100 hover:border-ink-300")}>
                          <div className={`h-10 rounded-md bg-gradient-to-br ${p.gradient}`} />
                          <p className="mt-1 text-[10px] font-bold text-ink-900">{p.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Typography</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label>Font</Label>
                    <div className="grid grid-cols-5 gap-1.5">
                      {FONT_OPTIONS.map((f) => (
                        <button key={f.id} type="button" onClick={() => patch("style", { ...theme.style, font: f.id as FontFamily })}
                          className={cn("rounded-xl border-2 px-2 py-2 text-center transition", theme.style.font === f.id ? "border-ink-900 bg-ink-50" : "border-ink-200 hover:border-ink-300")}>
                          <p className="text-base font-bold">{f.preview}</p>
                          <p className="mt-0.5 text-[10px] text-ink-500">{f.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Roundness</Label>
                    <div className="flex gap-2">
                      {(["sharp", "soft", "pill"] as const).map((r) => (
                        <button key={r} type="button" onClick={() => patch("style", { ...theme.style, radiusScale: r })}
                          className={cn("flex-1 rounded-xl border-2 px-3 py-2 text-center text-xs font-bold transition", theme.style.radiusScale === r ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 hover:border-ink-300")}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* HEADER */}
        <TabsContent value="header">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award className="h-4 w-4" /> Header badges &amp; signals</CardTitle>
              <p className="mt-1 text-sm text-ink-500">What's shown next to your store name.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Status</Label>
                  <Select value={theme.header.status} onChange={(e) => patch("header", { ...theme.header, status: e.target.value as "open" | "busy" | "closed" | "off" })}>
                    <option value="open">Open — green</option>
                    <option value="busy">Busy — amber</option>
                    <option value="closed">Closed — red</option>
                    <option value="off">Hide status badge</option>
                  </Select>
                </div>
                <div>
                  <Label>Status label</Label>
                  <Input value={theme.header.statusLabel ?? ""} onChange={(e) => patch("header", { ...theme.header, statusLabel: e.target.value })} placeholder="Open · Closed · Back Mon" />
                </div>
              </div>

              <ToggleRow title="Verified badge" desc="Green checkmark next to your logo" checked={theme.header.showVerifiedBadge} onChange={(v) => patch("header", { ...theme.header, showVerifiedBadge: v })} />

              <ToggleRow title="Show ratings" desc="Star rating + review count" checked={theme.header.showRatings} onChange={(v) => patch("header", { ...theme.header, showRatings: v })} />
              {theme.header.showRatings && (
                <div className="grid grid-cols-2 gap-3 pl-3">
                  <div>
                    <Label>Rating (0-5)</Label>
                    <Input type="number" step="0.1" max="5" min="0" value={theme.header.ratingValue ?? 5} onChange={(e) => patch("header", { ...theme.header, ratingValue: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label>Review count</Label>
                    <Input type="number" min="0" value={theme.header.ratingCount ?? 0} onChange={(e) => patch("header", { ...theme.header, ratingCount: Number(e.target.value) })} />
                  </div>
                </div>
              )}

              <ToggleRow title="Show followers" desc="Custom follower count text" checked={theme.header.showFollowers} onChange={(v) => patch("header", { ...theme.header, showFollowers: v })} />
              {theme.header.showFollowers && (
                <div className="pl-3">
                  <Input value={theme.header.followerText ?? ""} onChange={(e) => patch("header", { ...theme.header, followerText: e.target.value })} placeholder="1.2k followers" />
                </div>
              )}

              <ToggleRow title="Reply time" desc='Friendly text like "Replies in &lt; 1 hour"' checked={theme.header.showReplyTime} onChange={(v) => patch("header", { ...theme.header, showReplyTime: v })} />
              {theme.header.showReplyTime && (
                <div className="pl-3">
                  <Input value={theme.header.replyTimeText ?? ""} onChange={(e) => patch("header", { ...theme.header, replyTimeText: e.target.value })} placeholder="Replies in < 1 hour" />
                </div>
              )}

              <div>
                <Label>Custom badges</Label>
                <StringList
                  values={theme.header.customBadges}
                  onChange={(arr) => patch("header", { ...theme.header, customBadges: arr })}
                  placeholder="e.g. Local · Organic · Halal"
                />
                <p className="mt-1 text-xs text-ink-500">Short labels — one per row.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ANNOUNCEMENT */}
        <TabsContent value="announcement">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Megaphone className="h-4 w-4" /> Announcement bar</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Thin banner at the top — promo, holiday hours, free delivery, etc.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show banner" checked={theme.announcement.enabled} onChange={(v) => patch("announcement", { ...theme.announcement, enabled: v })} />
              <div>
                <Label>Message</Label>
                <Input placeholder="🎉 Free delivery on orders over $30" value={theme.announcement.text} onChange={(e) => patch("announcement", { ...theme.announcement, text: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <ColorField label="Background" value={theme.announcement.bgColor ?? "#101828"} onChange={(v) => patch("announcement", { ...theme.announcement, bgColor: v })} />
                <ColorField label="Text color" value={theme.announcement.fgColor ?? "#ffffff"} onChange={(v) => patch("announcement", { ...theme.announcement, fgColor: v })} />
              </div>
              <div>
                <Label>Link (optional)</Label>
                <Input placeholder="https://your-promo.com" value={theme.announcement.link ?? ""} onChange={(e) => patch("announcement", { ...theme.announcement, link: e.target.value })} />
              </div>
              <Preview>
                <div className="rounded-xl px-4 py-2 text-center text-sm font-semibold" style={{ backgroundColor: theme.announcement.bgColor ?? "#101828", color: theme.announcement.fgColor ?? "#ffffff" }}>
                  {theme.announcement.text || "Your announcement"}
                </div>
              </Preview>
            </CardContent>
          </Card>
        </TabsContent>

        {/* HERO */}
        <TabsContent value="hero">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Type className="h-4 w-4" /> Hero block</CardTitle>
              <p className="mt-1 text-sm text-ink-500">A welcome message above your products.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show hero" checked={theme.hero.enabled} onChange={(v) => patch("hero", { ...theme.hero, enabled: v })} />
              <div>
                <Label>Title</Label>
                <Input placeholder="Tiny-batch pastries, made daily" value={theme.hero.title ?? ""} onChange={(e) => patch("hero", { ...theme.hero, title: e.target.value })} />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Textarea rows={2} placeholder="Stone-ground flour, French butter, an oven that never sleeps." value={theme.hero.subtitle ?? ""} onChange={(e) => patch("hero", { ...theme.hero, subtitle: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Primary CTA text</Label>
                  <Input placeholder="Shop today's drop" value={theme.hero.ctaText ?? ""} onChange={(e) => patch("hero", { ...theme.hero, ctaText: e.target.value })} />
                </div>
                <div>
                  <Label>Primary CTA link</Label>
                  <Input placeholder="#products" value={theme.hero.ctaLink ?? ""} onChange={(e) => patch("hero", { ...theme.hero, ctaLink: e.target.value })} />
                </div>
                <div>
                  <Label>Secondary CTA text</Label>
                  <Input placeholder="DM on WhatsApp" value={theme.hero.ctaSecondaryText ?? ""} onChange={(e) => patch("hero", { ...theme.hero, ctaSecondaryText: e.target.value })} />
                </div>
                <div>
                  <Label>Secondary CTA link</Label>
                  <Input placeholder="https://wa.me/..." value={theme.hero.ctaSecondaryLink ?? ""} onChange={(e) => patch("hero", { ...theme.hero, ctaSecondaryLink: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Hero background image (optional)</Label>
                <Input placeholder="https://images.unsplash.com/..." value={theme.hero.backgroundImageUrl ?? ""} onChange={(e) => patch("hero", { ...theme.hero, backgroundImageUrl: e.target.value })} />
              </div>
              <div>
                <Label>Alignment</Label>
                <div className="flex gap-2">
                  {(["left", "center"] as const).map((a) => (
                    <button key={a} type="button" onClick={() => patch("hero", { ...theme.hero, align: a })}
                      className={cn("rounded-xl border-2 px-4 py-2 text-sm font-bold transition", (theme.hero.align ?? "center") === a ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 text-ink-700 hover:border-ink-300")}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LAYOUT */}
        <TabsContent value="layout">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><LayoutGrid className="h-4 w-4" /> Product layout</CardTitle></CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label>Layout style</Label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: "grid", name: "Grid", desc: "Best for variety" },
                    { id: "list", name: "List", desc: "Best for menus" },
                    { id: "lookbook", name: "Lookbook", desc: "Big photos" },
                  ] as { id: StorefrontLayout; name: string; desc: string }[]).map((l) => (
                    <button key={l.id} type="button" onClick={() => patch("layout", l.id)}
                      className={cn("rounded-2xl border-2 p-3 text-left transition", theme.layout === l.id ? "border-ink-900 bg-ink-900 text-white" : "border-ink-100 hover:border-ink-300")}>
                      <p className="text-sm font-bold">{l.name}</p>
                      <p className={cn("text-[11px]", theme.layout === l.id ? "text-white/70" : "text-ink-500")}>{l.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Products per row (desktop)</Label>
                <div className="flex gap-2">
                  {([2, 3, 4] as const).map((c) => (
                    <button key={c} type="button" onClick={() => patch("productsPerRow", c)}
                      className={cn("flex-1 rounded-xl border-2 px-3 py-2 text-center transition", theme.productsPerRow === c ? "border-ink-900 bg-ink-50" : "border-ink-200 hover:border-ink-300")}>
                      <p className="font-mono text-xs text-ink-500">{"▢".repeat(c)}</p>
                      <p className="mt-1 text-xs font-bold text-ink-900">{c} per row</p>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CARDS */}
        <TabsContent value="cards">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4" /> Product cards</CardTitle>
              <p className="mt-1 text-sm text-ink-500">How each product looks in the grid.</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label>Card style</Label>
                <div className="grid grid-cols-4 gap-2">
                  {(["rounded", "sharp", "minimal", "lush"] as CardStyle[]).map((s) => (
                    <button key={s} type="button" onClick={() => patch("card", { ...theme.card, style: s })}
                      className={cn("rounded-xl border-2 px-3 py-3 text-center transition", theme.card.style === s ? "border-ink-900 bg-ink-50" : "border-ink-200 hover:border-ink-300")}>
                      <p className="text-sm font-bold capitalize text-ink-900">{s}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Default sort</Label>
                <Select value={theme.card.sort} onChange={(e) => patch("card", { ...theme.card, sort: e.target.value as ProductSort })}>
                  <option value="newest">Newest first</option>
                  <option value="price-asc">Price — low to high</option>
                  <option value="price-desc">Price — high to low</option>
                  <option value="name">Name A→Z</option>
                </Select>
              </div>
              <ToggleRow title="Show description in card" desc="Snippet under the price" checked={theme.display.showDescriptionInCard} onChange={(v) => patch("display", { ...theme.display, showDescriptionInCard: v })} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* DISPLAY / BEHAVIOR */}
        <TabsContent value="behavior">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Eye className="h-4 w-4" /> Display options</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <ToggleRow title="Show search bar" checked={theme.display.showSearch} onChange={(v) => patch("display", { ...theme.display, showSearch: v })} />
              <ToggleRow title="Show category chips" checked={theme.display.showCategories} onChange={(v) => patch("display", { ...theme.display, showCategories: v })} />
              <ToggleRow title="Show stock counts" desc='"X left" badges' checked={theme.display.showStock} onChange={(v) => patch("display", { ...theme.display, showStock: v })} />
              <ToggleRow title="Show sale badges" desc='"Save 20%" overlays' checked={theme.display.showSaleBadges} onChange={(v) => patch("display", { ...theme.display, showSaleBadges: v })} />
              <ToggleRow title="Show social icons in header" checked={theme.display.showSocial} onChange={(v) => patch("display", { ...theme.display, showSocial: v })} />
              <ToggleRow title="Hide prices (DM for price)" desc="Customers must message to ask" checked={theme.display.hidePrices} onChange={(v) => patch("display", { ...theme.display, hidePrices: v })} />
              <ToggleRow title="Hide out-of-stock items" checked={theme.display.hideOutOfStock} onChange={(v) => patch("display", { ...theme.display, hideOutOfStock: v })} />
              <ToggleRow title="Confetti on order" desc="A little burst after checkout" checked={theme.display.confetti} onChange={(v) => patch("display", { ...theme.display, confetti: v })} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* PROMO */}
        <TabsContent value="promo">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Truck className="h-4 w-4" /> Promotions &amp; minimums</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Free shipping threshold" checked={theme.promo.freeShippingEnabled} onChange={(v) => patch("promo", { ...theme.promo, freeShippingEnabled: v })} />
              {theme.promo.freeShippingEnabled && (
                <div className="grid grid-cols-2 gap-3 pl-3">
                  <div>
                    <Label>Threshold</Label>
                    <Input type="number" step="0.01" value={theme.promo.freeShippingThreshold} onChange={(e) => patch("promo", { ...theme.promo, freeShippingThreshold: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label>Banner text (optional)</Label>
                    <Input placeholder="Free shipping over $25" value={theme.promo.freeShippingText ?? ""} onChange={(e) => patch("promo", { ...theme.promo, freeShippingText: e.target.value })} />
                  </div>
                </div>
              )}

              <ToggleRow title="Minimum order amount" desc="Block checkout below this" checked={theme.promo.minOrderEnabled} onChange={(v) => patch("promo", { ...theme.promo, minOrderEnabled: v })} />
              {theme.promo.minOrderEnabled && (
                <div className="pl-3">
                  <Label>Min order</Label>
                  <Input type="number" step="0.01" value={theme.promo.minOrderAmount} onChange={(e) => patch("promo", { ...theme.promo, minOrderAmount: Number(e.target.value) })} />
                </div>
              )}

              <div>
                <Label>Estimated delivery text</Label>
                <Input placeholder="Same-day delivery within Beirut" value={theme.promo.estimatedDeliveryText ?? ""} onChange={(e) => patch("promo", { ...theme.promo, estimatedDeliveryText: e.target.value })} />
              </div>
              <div>
                <Label>WhatsApp message intro</Label>
                <Textarea rows={2} placeholder="Hi! I'd like to place this order:" value={theme.promo.whatsappGreetingPrefix ?? ""} onChange={(e) => patch("promo", { ...theme.promo, whatsappGreetingPrefix: e.target.value })} />
                <p className="mt-1 text-xs text-ink-500">Prepended to every order message.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ABOUT */}
        <TabsContent value="about">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Info className="h-4 w-4" /> About block</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show about" checked={theme.about.enabled} onChange={(v) => patch("about", { ...theme.about, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="Our story" value={theme.about.title ?? ""} onChange={(e) => patch("about", { ...theme.about, title: e.target.value })} />
              </div>
              <div>
                <Label>Body</Label>
                <Textarea rows={5} placeholder="We started in 2024…" value={about} onChange={(e) => setAbout(e.target.value)} />
              </div>
              <div>
                <Label>Image URL (optional)</Label>
                <Input placeholder="https://..." value={theme.about.imageUrl ?? ""} onChange={(e) => patch("about", { ...theme.about, imageUrl: e.target.value })} />
              </div>
              <div>
                <Label>Key points / values</Label>
                <StringList values={theme.about.bullets ?? []} onChange={(arr) => patch("about", { ...theme.about, bullets: arr })} placeholder="e.g. Locally sourced" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <Label>Founder name</Label>
                  <Input value={theme.about.founderName ?? ""} onChange={(e) => patch("about", { ...theme.about, founderName: e.target.value })} placeholder="Mia Khoury" />
                </div>
                <div>
                  <Label>Role</Label>
                  <Input value={theme.about.founderRole ?? ""} onChange={(e) => patch("about", { ...theme.about, founderRole: e.target.value })} placeholder="Founder &amp; head baker" />
                </div>
                <div>
                  <Label>Short quote</Label>
                  <Input value={theme.about.founderQuote ?? ""} onChange={(e) => patch("about", { ...theme.about, founderQuote: e.target.value })} placeholder="One simple recipe at a time." />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ */}
        <TabsContent value="faq">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><HelpCircle className="h-4 w-4" /> FAQ</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Answer the questions you keep getting on WhatsApp.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show FAQ" checked={theme.faq.enabled} onChange={(v) => patch("faq", { ...theme.faq, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="Frequently asked" value={theme.faq.title ?? ""} onChange={(e) => patch("faq", { ...theme.faq, title: e.target.value })} />
              </div>
              <div className="space-y-3">
                {theme.faq.items.map((it, i) => (
                  <div key={i} className="space-y-2 rounded-2xl border border-ink-100 p-3">
                    <Input placeholder="Question" value={it.q} onChange={(e) => {
                      const next = [...theme.faq.items]; next[i] = { ...it, q: e.target.value };
                      patch("faq", { ...theme.faq, items: next });
                    }} />
                    <Textarea rows={2} placeholder="Answer" value={it.a} onChange={(e) => {
                      const next = [...theme.faq.items]; next[i] = { ...it, a: e.target.value };
                      patch("faq", { ...theme.faq, items: next });
                    }} />
                    <Button variant="ghost" size="sm" onClick={() => {
                      patch("faq", { ...theme.faq, items: theme.faq.items.filter((_, idx) => idx !== i) });
                    }} leftIcon={<Trash2 className="h-3.5 w-3.5" />}>Remove</Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => patch("faq", { ...theme.faq, items: [...theme.faq.items, { q: "", a: "" }] })}>
                  Add question
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TESTIMONIALS */}
        <TabsContent value="testimonials">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Customer testimonials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show testimonials" checked={theme.testimonials.enabled} onChange={(v) => patch("testimonials", { ...theme.testimonials, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="Loved by customers" value={theme.testimonials.title ?? ""} onChange={(e) => patch("testimonials", { ...theme.testimonials, title: e.target.value })} />
              </div>
              <div className="space-y-3">
                {theme.testimonials.items.map((it, i) => (
                  <div key={i} className="space-y-2 rounded-2xl border border-ink-100 p-3">
                    <Textarea rows={2} placeholder='"Best matcha in town. I order weekly."' value={it.text} onChange={(e) => {
                      const next = [...theme.testimonials.items]; next[i] = { ...it, text: e.target.value };
                      patch("testimonials", { ...theme.testimonials, items: next });
                    }} />
                    <div className="grid grid-cols-3 gap-2">
                      <Input placeholder="Name" value={it.name} onChange={(e) => {
                        const next = [...theme.testimonials.items]; next[i] = { ...it, name: e.target.value };
                        patch("testimonials", { ...theme.testimonials, items: next });
                      }} />
                      <Input placeholder="Role / city" value={it.role ?? ""} onChange={(e) => {
                        const next = [...theme.testimonials.items]; next[i] = { ...it, role: e.target.value };
                        patch("testimonials", { ...theme.testimonials, items: next });
                      }} />
                      <Input type="number" min="1" max="5" placeholder="Stars 1-5" value={it.rating ?? 5} onChange={(e) => {
                        const next = [...theme.testimonials.items]; next[i] = { ...it, rating: Number(e.target.value) };
                        patch("testimonials", { ...theme.testimonials, items: next });
                      }} />
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => {
                      patch("testimonials", { ...theme.testimonials, items: theme.testimonials.items.filter((_, idx) => idx !== i) });
                    }} leftIcon={<Trash2 className="h-3.5 w-3.5" />}>Remove</Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => patch("testimonials", { ...theme.testimonials, items: [...theme.testimonials.items, { text: "", name: "", rating: 5 }] })}>
                  Add testimonial
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* POLICIES */}
        <TabsContent value="policies">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Store policies</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Shipping, returns, terms — anything customers should know.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show policies block" checked={theme.policies.enabled} onChange={(v) => patch("policies", { ...theme.policies, enabled: v })} />
              <div className="space-y-3">
                {theme.policies.blocks.map((b, i) => (
                  <div key={i} className="space-y-2 rounded-2xl border border-ink-100 p-3">
                    <Input placeholder="Heading (e.g. Returns)" value={b.title} onChange={(e) => {
                      const next = [...theme.policies.blocks]; next[i] = { ...b, title: e.target.value };
                      patch("policies", { ...theme.policies, blocks: next });
                    }} />
                    <Textarea rows={3} placeholder="Plain-language policy text…" value={b.body} onChange={(e) => {
                      const next = [...theme.policies.blocks]; next[i] = { ...b, body: e.target.value };
                      patch("policies", { ...theme.policies, blocks: next });
                    }} />
                    <Button variant="ghost" size="sm" onClick={() => {
                      patch("policies", { ...theme.policies, blocks: theme.policies.blocks.filter((_, idx) => idx !== i) });
                    }} leftIcon={<Trash2 className="h-3.5 w-3.5" />}>Remove</Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => patch("policies", { ...theme.policies, blocks: [...theme.policies.blocks, { title: "", body: "" }] })}>
                  Add policy
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CONTACT */}
        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Phone className="h-4 w-4" /> Contact info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show contact block on page" checked={theme.contact.showContactBlock} onChange={(v) => patch("contact", { ...theme.contact, showContactBlock: v })} />
              <div>
                <Label className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone</Label>
                <Input placeholder="+961 1 234 567" value={theme.contact.phone ?? ""} onChange={(e) => patch("contact", { ...theme.contact, phone: e.target.value })} />
              </div>
              <div>
                <Label className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email</Label>
                <Input type="email" placeholder="hello@example.com" value={theme.contact.email ?? ""} onChange={(e) => patch("contact", { ...theme.contact, email: e.target.value })} />
              </div>
              <div>
                <Label className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Google Maps embed URL</Label>
                <Input placeholder="https://maps.google.com/?q=..." value={theme.contact.mapsUrl ?? ""} onChange={(e) => patch("contact", { ...theme.contact, mapsUrl: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* NEWSLETTER */}
        <TabsContent value="newsletter">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Newspaper className="h-4 w-4" /> Newsletter signup</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Capture emails — block above the footer.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show newsletter block" checked={theme.newsletter.enabled} onChange={(v) => patch("newsletter", { ...theme.newsletter, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="Get drops first" value={theme.newsletter.title ?? ""} onChange={(e) => patch("newsletter", { ...theme.newsletter, title: e.target.value })} />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Input placeholder="Weekly menu. No spam." value={theme.newsletter.subtitle ?? ""} onChange={(e) => patch("newsletter", { ...theme.newsletter, subtitle: e.target.value })} />
              </div>
              <div>
                <Label>Button text</Label>
                <Input placeholder="Subscribe" value={theme.newsletter.buttonText ?? ""} onChange={(e) => patch("newsletter", { ...theme.newsletter, buttonText: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FOOTER */}
        <TabsContent value="footer">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Footer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Business hours</Label>
                <Textarea rows={3} placeholder={"Mon–Fri 9am–6pm\nSat 10am–4pm\nSun closed"} value={hours} onChange={(e) => setHours(e.target.value)} />
              </div>
              <div>
                <Label className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Address</Label>
                <Input placeholder="123 Main St, Beirut" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div>
                <Label>Footer message</Label>
                <Input placeholder="Made with love in Lebanon." value={theme.footer.text ?? ""} onChange={(e) => patch("footer", { ...theme.footer, text: e.target.value })} />
              </div>
              <ToggleRow title="Show hours" checked={theme.footer.showHours ?? true} onChange={(v) => patch("footer", { ...theme.footer, showHours: v })} />
              <ToggleRow title="Show address" checked={theme.footer.showAddress ?? true} onChange={(v) => patch("footer", { ...theme.footer, showAddress: v })} />
              <ToggleRow title="Show socials" checked={theme.footer.showSocials ?? true} onChange={(v) => patch("footer", { ...theme.footer, showSocials: v })} />
              <ToggleRow title="Show policies block in footer" checked={theme.footer.showPolicies ?? true} onChange={(v) => patch("footer", { ...theme.footer, showPolicies: v })} />
              <ToggleRow title="Show contact in footer" checked={theme.footer.showContact ?? true} onChange={(v) => patch("footer", { ...theme.footer, showContact: v })} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEO */}
        <TabsContent value="seo">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Search className="h-4 w-4" /> Search &amp; social previews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Page title</Label>
                <Input placeholder={`${initial.name} — Order online`} value={theme.seo.title ?? ""} onChange={(e) => patch("seo", { ...theme.seo, title: e.target.value })} />
              </div>
              <div>
                <Label>Meta description</Label>
                <Textarea rows={3} placeholder="One-line pitch — what you sell, where, how to order." value={theme.seo.description ?? ""} onChange={(e) => patch("seo", { ...theme.seo, description: e.target.value })} />
              </div>
              <div>
                <Label>Keywords</Label>
                <Input placeholder="bakery, matcha, beirut" value={theme.seo.keywords ?? ""} onChange={(e) => patch("seo", { ...theme.seo, keywords: e.target.value })} />
              </div>
              <ToggleRow title="Allow search engines (index)" desc="Off = hidden from Google" checked={theme.seo.index ?? true} onChange={(v) => patch("seo", { ...theme.seo, index: v })} />
              <Preview>
                <div className="rounded-xl border border-ink-200 bg-white p-3">
                  <p className="text-sm font-semibold text-blue-700">{theme.seo.title || initial.name}</p>
                  <p className="text-[11px] text-green-700">ohp.co/{initial.slug}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-600">
                    {theme.seo.description || initial.description || "Your store on ohp."}
                  </p>
                </div>
              </Preview>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ANALYTICS */}
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Tracking</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Optional — for measuring visits and ads.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Google Analytics ID</Label>
                <Input placeholder="G-XXXXXXX" value={theme.analytics.googleAnalyticsId ?? ""} onChange={(e) => patch("analytics", { ...theme.analytics, googleAnalyticsId: e.target.value })} />
              </div>
              <div>
                <Label>Meta (Facebook) Pixel ID</Label>
                <Input placeholder="123456789012345" value={theme.analytics.metaPixelId ?? ""} onChange={(e) => patch("analytics", { ...theme.analytics, metaPixelId: e.target.value })} />
              </div>
              <div>
                <Label>TikTok Pixel ID</Label>
                <Input placeholder="C9XXXXXXXX" value={theme.analytics.tiktokPixelId ?? ""} onChange={(e) => patch("analytics", { ...theme.analytics, tiktokPixelId: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* NAV */}
        <TabsContent value="nav">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MenuIcon className="h-4 w-4" /> Header navigation</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Up to 5 quick links in the store header (e.g. Menu, Reviews, Book).</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show nav links" checked={theme.nav.enabled} onChange={(v) => patch("nav", { ...theme.nav, enabled: v })} />
              <div className="space-y-3">
                {theme.nav.links.map((l, i) => (
                  <div key={i} className="grid grid-cols-1 gap-2 rounded-2xl border border-ink-100 p-3 sm:grid-cols-[1fr_1fr_auto]">
                    <Input placeholder="Label" value={l.label} onChange={(e) => {
                      const next = [...theme.nav.links]; next[i] = { ...l, label: e.target.value };
                      patch("nav", { ...theme.nav, links: next });
                    }} />
                    <Input placeholder="Link (#section or https://…)" value={l.href} onChange={(e) => {
                      const next = [...theme.nav.links]; next[i] = { ...l, href: e.target.value };
                      patch("nav", { ...theme.nav, links: next });
                    }} />
                    <Button variant="ghost" size="icon" onClick={() => patch("nav", { ...theme.nav, links: theme.nav.links.filter((_, idx) => idx !== i) })}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
                {theme.nav.links.length < 5 && (
                  <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => patch("nav", { ...theme.nav, links: [...theme.nav.links, { label: "", href: "" }] })}>
                    Add link
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* GALLERY */}
        <TabsContent value="gallery">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Camera className="h-4 w-4" /> Photo gallery</CardTitle>
              <p className="mt-1 text-sm text-ink-500">A strip of lifestyle shots on your store page.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show gallery" checked={theme.gallery.enabled} onChange={(v) => patch("gallery", { ...theme.gallery, enabled: v })} />
              <div>
                <Label>Heading (optional)</Label>
                <Input placeholder="From our kitchen" value={theme.gallery.title ?? ""} onChange={(e) => patch("gallery", { ...theme.gallery, title: e.target.value })} />
              </div>
              <div>
                <Label>Image URLs</Label>
                <StringList
                  values={theme.gallery.images}
                  onChange={(arr) => patch("gallery", { ...theme.gallery, images: arr })}
                  placeholder="https://images.unsplash.com/…"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* VIDEO */}
        <TabsContent value="video">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Video className="h-4 w-4" /> Video block</CardTitle>
              <p className="mt-1 text-sm text-ink-500">YouTube or Vimeo URL — becomes a featured video on your store.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show video block" checked={theme.video.enabled} onChange={(v) => patch("video", { ...theme.video, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="See how we make it" value={theme.video.title ?? ""} onChange={(e) => patch("video", { ...theme.video, title: e.target.value })} />
              </div>
              <div>
                <Label>Video URL</Label>
                <Input placeholder="https://youtube.com/watch?v=… or https://vimeo.com/…" value={theme.video.url ?? ""} onChange={(e) => patch("video", { ...theme.video, url: e.target.value })} />
              </div>
              <div>
                <Label>Caption</Label>
                <Input placeholder="30-second behind the scenes" value={theme.video.caption ?? ""} onChange={(e) => patch("video", { ...theme.video, caption: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TRUST */}
        <TabsContent value="trust">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Trust badges</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Payment methods, awards, certifications — build confidence.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show trust badges" checked={theme.trust.enabled} onChange={(v) => patch("trust", { ...theme.trust, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="Why shop with us" value={theme.trust.title ?? ""} onChange={(e) => patch("trust", { ...theme.trust, title: e.target.value })} />
              </div>
              <div className="space-y-2">
                {theme.trust.items.map((it, i) => (
                  <div key={i} className="grid grid-cols-1 gap-2 rounded-2xl border border-ink-100 p-3 sm:grid-cols-[80px_1fr_auto]">
                    <Input placeholder="🚚" value={it.emoji} onChange={(e) => {
                      const next = [...theme.trust.items]; next[i] = { ...it, emoji: e.target.value };
                      patch("trust", { ...theme.trust, items: next });
                    }} />
                    <Input placeholder="Free delivery over $25" value={it.label} onChange={(e) => {
                      const next = [...theme.trust.items]; next[i] = { ...it, label: e.target.value };
                      patch("trust", { ...theme.trust, items: next });
                    }} />
                    <Button variant="ghost" size="icon" onClick={() => patch("trust", { ...theme.trust, items: theme.trust.items.filter((_, idx) => idx !== i) })}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => patch("trust", { ...theme.trust, items: [...theme.trust.items, { emoji: "✅", label: "" }] })}>
                  Add badge
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FEATURED PRODUCTS */}
        <TabsContent value="featured">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Star className="h-4 w-4" /> Featured products</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Pin specific products to a hero row above the grid. Enter product IDs.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show featured row" checked={theme.featured.enabled} onChange={(v) => patch("featured", { ...theme.featured, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="This week's favorites" value={theme.featured.title ?? ""} onChange={(e) => patch("featured", { ...theme.featured, title: e.target.value })} />
              </div>
              <div>
                <Label>Product IDs</Label>
                <StringList
                  values={theme.featured.productIds}
                  onChange={(arr) => patch("featured", { ...theme.featured, productIds: arr })}
                  placeholder="Copy an ID from the product edit URL"
                />
                <p className="mt-1 text-xs text-ink-500">Find each ID in the URL of Products → Edit.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LABELS */}
        <TabsContent value="labels">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Tag className="h-4 w-4" /> Button labels</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Rename the built-in call-to-actions.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Add-to-cart button</Label>
                <Input placeholder="Add" value={theme.labels.addToCart ?? ""} onChange={(e) => patch("labels", { ...theme.labels, addToCart: e.target.value })} />
              </div>
              <div>
                <Label>View product link</Label>
                <Input placeholder="View →" value={theme.labels.viewProduct ?? ""} onChange={(e) => patch("labels", { ...theme.labels, viewProduct: e.target.value })} />
              </div>
              <div>
                <Label>Checkout CTA</Label>
                <Input placeholder="Check out" value={theme.labels.checkoutCta ?? ""} onChange={(e) => patch("labels", { ...theme.labels, checkoutCta: e.target.value })} />
              </div>
              <div>
                <Label>Empty cart message</Label>
                <Input placeholder="Your cart's empty" value={theme.labels.emptyCartText ?? ""} onChange={(e) => patch("labels", { ...theme.labels, emptyCartText: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ORDER FORM */}
        <TabsContent value="fields">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ListChecks className="h-4 w-4" /> Checkout questions</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Extra fields your buyers can fill during checkout.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <ToggleRow title="Ask for gift message" checked={theme.customFields.askGiftMessage} onChange={(v) => patch("customFields", { ...theme.customFields, askGiftMessage: v })} />
              <ToggleRow title="Ask for preferred delivery date" checked={theme.customFields.askDeliveryDate} onChange={(v) => patch("customFields", { ...theme.customFields, askDeliveryDate: v })} />
              <ToggleRow title="Ask about allergies" desc="Useful for food sellers" checked={theme.customFields.askAllergies} onChange={(v) => patch("customFields", { ...theme.customFields, askAllergies: v })} />
              <ToggleRow title="Ask for company name" desc="For B2B customers" checked={theme.customFields.askCompanyName} onChange={(v) => patch("customFields", { ...theme.customFields, askCompanyName: v })} />
              <div>
                <Label>Extra note to buyer (shown above the form)</Label>
                <Textarea rows={2} placeholder="Same-day delivery only within Beirut." value={theme.customFields.extraNote ?? ""} onChange={(e) => patch("customFields", { ...theme.customFields, extraNote: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* POPUPS */}
        <TabsContent value="popups">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Timer className="h-4 w-4" /> Welcome popup</CardTitle>
                <p className="mt-1 text-sm text-ink-500">First-visit modal — promo, welcome, email capture.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleRow title="Show welcome popup" checked={theme.welcomePopup.enabled} onChange={(v) => patch("welcomePopup", { ...theme.welcomePopup, enabled: v })} />
                <div>
                  <Label>Title</Label>
                  <Input placeholder="Welcome! 🎁" value={theme.welcomePopup.title ?? ""} onChange={(e) => patch("welcomePopup", { ...theme.welcomePopup, title: e.target.value })} />
                </div>
                <div>
                  <Label>Body</Label>
                  <Textarea rows={2} placeholder="First order? Use code HELLO for 10% off." value={theme.welcomePopup.body ?? ""} onChange={(e) => patch("welcomePopup", { ...theme.welcomePopup, body: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="CTA text" value={theme.welcomePopup.ctaText ?? ""} onChange={(e) => patch("welcomePopup", { ...theme.welcomePopup, ctaText: e.target.value })} />
                  <Input placeholder="CTA link" value={theme.welcomePopup.ctaLink ?? ""} onChange={(e) => patch("welcomePopup", { ...theme.welcomePopup, ctaLink: e.target.value })} />
                </div>
                <ToggleRow title="Capture email in popup" checked={theme.welcomePopup.emailCapture} onChange={(v) => patch("welcomePopup", { ...theme.welcomePopup, emailCapture: v })} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Timer className="h-4 w-4" /> Countdown banner</CardTitle>
                <p className="mt-1 text-sm text-ink-500">Urgency ticker — sale ends in HH:MM:SS.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleRow title="Show countdown" checked={theme.countdown.enabled} onChange={(v) => patch("countdown", { ...theme.countdown, enabled: v })} />
                <div>
                  <Label>Text</Label>
                  <Input placeholder="Weekend sale ends in" value={theme.countdown.text} onChange={(e) => patch("countdown", { ...theme.countdown, text: e.target.value })} />
                </div>
                <div>
                  <Label>Ends at (local date-time)</Label>
                  <Input type="datetime-local" value={theme.countdown.endsAt ?? ""} onChange={(e) => patch("countdown", { ...theme.countdown, endsAt: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <ColorField label="Background" value={theme.countdown.bgColor ?? "#f59e0b"} onChange={(v) => patch("countdown", { ...theme.countdown, bgColor: v })} />
                  <ColorField label="Text" value={theme.countdown.fgColor ?? "#101828"} onChange={(v) => patch("countdown", { ...theme.countdown, fgColor: v })} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* COMPLIANCE */}
        <TabsContent value="compliance">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldAlert className="h-4 w-4" /> Age gate</CardTitle>
                <p className="mt-1 text-sm text-ink-500">Force visitors to confirm they're old enough (alcohol/tobacco).</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleRow title="Enforce age gate" checked={theme.ageGate.enabled} onChange={(v) => patch("ageGate", { ...theme.ageGate, enabled: v })} />
                <div>
                  <Label>Minimum age</Label>
                  <Input type="number" value={theme.ageGate.minAge} onChange={(e) => patch("ageGate", { ...theme.ageGate, minAge: Number(e.target.value) })} />
                </div>
                <div>
                  <Label>Custom message</Label>
                  <Textarea rows={2} placeholder="You must be 18+ to enter this shop." value={theme.ageGate.message ?? ""} onChange={(e) => patch("ageGate", { ...theme.ageGate, message: e.target.value })} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Cookie className="h-4 w-4" /> Cookie consent</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleRow title="Show consent banner" checked={theme.cookieConsent.enabled} onChange={(v) => patch("cookieConsent", { ...theme.cookieConsent, enabled: v })} />
                <div>
                  <Label>Message</Label>
                  <Textarea rows={2} placeholder="We use cookies to improve your experience." value={theme.cookieConsent.text ?? ""} onChange={(e) => patch("cookieConsent", { ...theme.cookieConsent, text: e.target.value })} />
                </div>
                <div>
                  <Label>Accept button label</Label>
                  <Input placeholder="Got it" value={theme.cookieConsent.acceptLabel ?? ""} onChange={(e) => patch("cookieConsent", { ...theme.cookieConsent, acceptLabel: e.target.value })} />
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ImagePlus className="h-4 w-4" /> Tax notice</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleRow title="Show tax notice below prices" checked={theme.taxNotice.enabled} onChange={(v) => patch("taxNotice", { ...theme.taxNotice, enabled: v })} />
                <div>
                  <Label>Notice text</Label>
                  <Input placeholder="Prices include 11% VAT" value={theme.taxNotice.text ?? ""} onChange={(e) => patch("taxNotice", { ...theme.taxNotice, text: e.target.value })} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* INSTAGRAM */}
        <TabsContent value="instagram">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Instagram className="h-4 w-4" /> Instagram feed</CardTitle>
              <p className="mt-1 text-sm text-ink-500">Embed a feed from a third-party widget (SnapWidget, LightWidget, etc).</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ToggleRow title="Show Instagram feed" checked={theme.instagramFeed.enabled} onChange={(v) => patch("instagramFeed", { ...theme.instagramFeed, enabled: v })} />
              <div>
                <Label>Heading</Label>
                <Input placeholder="From our Instagram" value={theme.instagramFeed.title ?? ""} onChange={(e) => patch("instagramFeed", { ...theme.instagramFeed, title: e.target.value })} />
              </div>
              <div>
                <Label>Embed URL</Label>
                <Input placeholder="https://snapwidget.com/embed/xxxxxx" value={theme.instagramFeed.embedUrl ?? ""} onChange={(e) => patch("instagramFeed", { ...theme.instagramFeed, embedUrl: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ADVANCED */}
        <TabsContent value="advanced">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Code2 className="h-4 w-4" /> Advanced</CardTitle>
              <p className="mt-1 text-sm text-ink-500">
                Only if you know what you're doing.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Custom CSS</Label>
                <Textarea rows={6} className="font-mono text-xs" placeholder=".site-header { background: black; }" value={theme.advanced.customCss ?? ""} onChange={(e) => patch("advanced", { ...theme.advanced, customCss: e.target.value })} />
                <p className="mt-1 text-xs text-ink-500">
                  Overrides your theme. Use tracking IDs in the Tracking tab for analytics — raw
                  scripts aren't allowed for security reasons.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LOCALE */}
        <TabsContent value="locale">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe className="h-4 w-4" /> Locale</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ToggleRow title="Right-to-left layout (Arabic/Hebrew)" desc="Flip the storefront direction" checked={theme.locale.rtl} onChange={(v) => patch("locale", { ...theme.locale, rtl: v })} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="sticky bottom-4 flex items-center justify-between gap-2 rounded-3xl border border-ink-100 bg-white/95 p-3 backdrop-blur shadow-card">
        <p className="hidden text-xs text-ink-500 sm:block">
          <Heart className="mr-1 inline h-3 w-3 text-rose-500" />
          Changes go live on ohp.co/{initial.slug} immediately after saving.
        </p>
        <div className="flex flex-1 items-center justify-end gap-2">
          <a href={`/${initial.slug}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="md" leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}>
              View live
            </Button>
          </a>
          <Button variant="brand" size="md" loading={saving} leftIcon={<Save className="h-3.5 w-3.5" />} onClick={save}>
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  title,
  desc,
  checked,
  onChange,
}: {
  title: string;
  desc?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-ink-100 p-3">
      <div>
        <p className="text-sm font-bold text-ink-900">{title}</p>
        {desc && <p className="text-xs text-ink-500">{desc}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function Preview({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">Preview</p>
      {children}
    </div>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex gap-2">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-12 cursor-pointer rounded-xl border border-ink-200" />
        <Input value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function StringList({ values, onChange, placeholder }: { values: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  return (
    <div className="space-y-2">
      {values.map((v, i) => (
        <div key={i} className="flex gap-2">
          <Input
            value={v}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...values]; next[i] = e.target.value; onChange(next);
            }}
          />
          <Button variant="ghost" size="icon" onClick={() => onChange(values.filter((_, idx) => idx !== i))} aria-label="Remove">
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => onChange([...values, ""])}>
        Add
      </Button>
    </div>
  );
}
