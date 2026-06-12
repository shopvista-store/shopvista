"use client";

import * as React from "react";
import {
  Eye,
  Palette,
  Sparkles,
  ImagePlus,
  Film,
  Trash2,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Input, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type CoverMode = "theme" | "image" | "video";

const STOCK_COVERS = [
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=70",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=70",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=70",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=70",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200&q=70",
  "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=1200&q=70",
];

const themes = [
  { id: "violet", name: "Violet", tag: "Default", gradient: "from-brand-300 via-brand-400 to-brand-600", live: true },
  { id: "matcha", name: "Matcha", gradient: "from-mint-300 via-mint-400 to-mint-600" },
  { id: "coral", name: "Coral", tag: "New", gradient: "from-butter-300 via-butter-400 to-butter-500" },
  { id: "ocean", name: "Ocean", gradient: "from-sky-300 via-sky-400 to-sky-600" },
  { id: "midnight", name: "Midnight", gradient: "from-ink-700 via-ink-800 to-ink-950" },
  { id: "blush", name: "Blush", gradient: "from-pink-200 via-rose-300 to-rose-400" },
  { id: "sunset", name: "Sunset", tag: "Hot", gradient: "from-amber-300 via-orange-400 to-rose-500" },
  { id: "forest", name: "Forest", gradient: "from-emerald-400 via-emerald-600 to-teal-800" },
  { id: "mocha", name: "Mocha", gradient: "from-amber-700 via-stone-700 to-stone-900" },
  { id: "cherry", name: "Cherry", gradient: "from-rose-400 via-red-500 to-red-700" },
  { id: "sand", name: "Sand", gradient: "from-amber-100 via-stone-200 to-stone-400" },
  { id: "neon", name: "Neon", tag: "Bold", gradient: "from-lime-300 via-emerald-400 to-cyan-500" },
  { id: "mono", name: "Mono", gradient: "from-stone-200 via-stone-400 to-stone-700" },
  { id: "iris", name: "Iris", gradient: "from-fuchsia-400 via-violet-500 to-indigo-700" },
];

const layouts = [
  { id: "grid", name: "Grid", desc: "Best for variety" },
  { id: "lookbook", name: "Lookbook", desc: "Big photos, big mood" },
  { id: "list", name: "List", desc: "Best for menus" },
];

export default function StorefrontPage() {
  const [theme, setTheme] = React.useState("violet");
  const [layout, setLayout] = React.useState("grid");
  const [showSocial, setShowSocial] = React.useState(true);
  const [showStock, setShowStock] = React.useState(true);
  const [coverMode, setCoverMode] = React.useState<CoverMode>("theme");
  const [coverImage, setCoverImage] = React.useState<string | null>(null);
  const [coverVideoUrl, setCoverVideoUrl] = React.useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const active = themes.find((t) => t.id === theme)!;

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      toast.error("Please drop an image (JPG, PNG, WEBP)");
      return;
    }
    const url = URL.createObjectURL(f);
    setCoverImage(url);
    setCoverMode("image");
    toast.success("Cover image set");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Storefront
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Style your store. Changes go live instantly.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="md" leftIcon={<Eye className="h-3.5 w-3.5" />}>
            Preview live
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {/* Cover image/video */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImagePlus className="h-4 w-4" />
                Cover backdrop
              </CardTitle>
              <p className="mt-1 text-sm text-ink-500">
                Pick a theme gradient, drop an image, or paste a video URL.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Mode toggle */}
              <div className="inline-flex rounded-xl bg-ink-100 p-1">
                {[
                  { key: "theme", label: "Theme", icon: Palette },
                  { key: "image", label: "Image", icon: ImagePlus },
                  { key: "video", label: "Video", icon: Film },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setCoverMode(m.key as CoverMode)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition",
                      coverMode === m.key
                        ? "bg-white text-ink-900 shadow-soft"
                        : "text-ink-500 hover:text-ink-700"
                    )}
                  >
                    <m.icon className="h-3.5 w-3.5" />
                    {m.label}
                  </button>
                ))}
              </div>

              {coverMode === "image" && (
                <div className="space-y-3">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="group relative grid aspect-[16/6] cursor-pointer place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50 transition hover:border-ink-400 hover:bg-ink-100"
                  >
                    {coverImage ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-ink-950/0 transition group-hover:bg-ink-950/40" />
                        <span className="relative z-10 opacity-0 transition group-hover:opacity-100">
                          <Button variant="secondary" size="sm" leftIcon={<ImagePlus className="h-3.5 w-3.5" />}>
                            Replace
                          </Button>
                        </span>
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-ink-500">
                        <ImagePlus className="h-6 w-6" />
                        <p className="text-sm font-semibold">Click to upload</p>
                        <p className="text-[11px]">JPG · PNG · WEBP up to 5MB</p>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={onFile}
                      className="hidden"
                    />
                  </div>
                  {coverImage && (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                      onClick={() => {
                        setCoverImage(null);
                        setCoverMode("theme");
                      }}
                    >
                      Remove
                    </Button>
                  )}

                  <div>
                    <Label>Or pick a stock cover</Label>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {STOCK_COVERS.map((u) => (
                        <button
                          key={u}
                          onClick={() => setCoverImage(u)}
                          className={cn(
                            "relative aspect-video overflow-hidden rounded-lg ring-2 transition",
                            coverImage === u
                              ? "ring-ink-900 scale-105"
                              : "ring-transparent hover:ring-ink-300"
                          )}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={u} alt="" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {coverMode === "video" && (
                <div className="space-y-3">
                  <div>
                    <Label>Video URL (MP4 / WebM)</Label>
                    <Input
                      leftAdornment={<LinkIcon className="h-4 w-4" />}
                      placeholder="https://example.com/cover.mp4"
                      value={coverVideoUrl}
                      onChange={(e) => setCoverVideoUrl(e.target.value)}
                    />
                  </div>
                  <div className="rounded-xl bg-ink-50 p-3 text-xs text-ink-600">
                    <p className="font-bold text-ink-900">Tip</p>
                    <p className="mt-0.5">
                      Keep videos under 5MB and 10 seconds. They auto-loop, muted, on every device.
                    </p>
                  </div>
                </div>
              )}

              {coverMode === "theme" && (
                <p className="rounded-xl bg-ink-50 p-3 text-xs text-ink-600">
                  Using the theme gradient below. Pick a new theme to change it.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Themes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={cn(
                      "group relative overflow-hidden rounded-3xl border-2 p-3 text-left transition-all",
                      theme === t.id ? "border-ink-900 shadow-card" : "border-ink-100 hover:border-ink-300"
                    )}
                  >
                    <div className={`mb-3 h-20 rounded-2xl bg-gradient-to-br ${t.gradient} shadow-inner`} />
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="truncate text-sm font-bold text-ink-900">{t.name}</p>
                      {theme === t.id ? (
                        <Badge variant="brand">Active</Badge>
                      ) : t.live ? (
                        <Badge variant="mint">Live</Badge>
                      ) : t.tag === "New" ? (
                        <Badge variant="butter">New</Badge>
                      ) : t.tag === "Hot" ? (
                        <Badge variant="danger">🔥</Badge>
                      ) : t.tag === "Bold" ? (
                        <Badge variant="info">Bold</Badge>
                      ) : null}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Layout</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3">
              {layouts.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLayout(l.id)}
                  className={cn(
                    "rounded-2xl border-2 p-3 text-left transition",
                    layout === l.id ? "border-ink-900 bg-ink-900 text-white" : "border-ink-100 hover:border-ink-300"
                  )}
                >
                  <p className="text-sm font-bold">{l.name}</p>
                  <p className={cn("text-[11px]", layout === l.id ? "text-white/70" : "text-ink-500")}>{l.desc}</p>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Display options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ToggleRow
                title="Show social links"
                desc="WhatsApp, Telegram, Instagram in your header"
                checked={showSocial}
                onChange={setShowSocial}
              />
              <ToggleRow
                title="Show stock counts"
                desc="Display 'X left' next to your products"
                checked={showStock}
                onChange={setShowStock}
              />
              <ToggleRow
                title="Show reviews"
                desc="Pull in your customer testimonials"
                checked={true}
                onChange={() => {}}
              />
              <ToggleRow
                title="Confetti on order"
                desc="A little burst of joy after checkout"
                checked={true}
                onChange={() => {}}
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Live preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mx-auto h-[520px] w-[260px] rounded-[2.5rem] border-[8px] border-ink-900 bg-ink-900 shadow-2xl">
                <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink-900" />
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white">
                  <div className="relative h-24 overflow-hidden">
                    {coverMode === "image" && coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    ) : coverMode === "video" && coverVideoUrl ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      >
                        <source src={coverVideoUrl} />
                      </video>
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/40" />
                    <div className="relative h-full px-4 pt-7">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-white/80">@sugarcloud</p>
                      <p className="text-sm font-extrabold text-white">Sugar Cloud Bakery</p>
                    </div>
                  </div>
                  <div className="relative px-3">
                    <div className={`absolute -top-6 grid h-12 w-12 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br ${active.gradient} text-xl shadow-md`}>
                      🧁
                    </div>
                  </div>
                  <div className="px-3 pt-8">
                    {layout === "grid" && (
                      <div className="grid grid-cols-2 gap-2">
                        {["🧁", "🍓", "🍪", "🍵"].map((e, i) => (
                          <div key={i} className="rounded-xl bg-ink-50 p-2">
                            <div className={`grid h-16 place-items-center rounded-lg bg-gradient-to-br ${active.gradient} text-2xl`}>
                              {e}
                            </div>
                            <p className="mt-1.5 text-[9px] font-bold text-ink-900">Product {i + 1}</p>
                            <p className="text-[9px] font-extrabold text-ink-700">$4.50</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {layout === "lookbook" && (
                      <div className="space-y-2">
                        {["🧁", "🍓"].map((e, i) => (
                          <div key={i} className="overflow-hidden rounded-xl">
                            <div className={`grid h-24 place-items-center bg-gradient-to-br ${active.gradient} text-4xl`}>
                              {e}
                            </div>
                            <div className="bg-white pt-1.5">
                              <p className="text-[10px] font-bold text-ink-900">Featured drop {i + 1}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {layout === "list" && (
                      <div className="space-y-1.5">
                        {["🧁", "🍓", "🍪", "🍵", "🧋"].map((e, i) => (
                          <div key={i} className="flex items-center gap-2 rounded-xl bg-ink-50 p-1.5">
                            <span className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${active.gradient} text-base`}>
                              {e}
                            </span>
                            <div className="flex-1">
                              <p className="text-[10px] font-bold text-ink-900">Product {i + 1}</p>
                              <p className="text-[9px] text-ink-500">Description</p>
                            </div>
                            <p className="text-[9px] font-extrabold">$4</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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
  desc: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-ink-100 p-3">
      <div>
        <p className="text-sm font-bold text-ink-900">{title}</p>
        <p className="text-xs text-ink-500">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
