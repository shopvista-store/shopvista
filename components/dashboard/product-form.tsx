"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { composeDescription } from "@/lib/ai/compose-description";
import { ImagePlus, Trash2, Sparkles, Eye, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { type DemoProduct, type DemoCategory } from "@/lib/demo/data";
import { saveProduct } from "@/app/dashboard/actions";
import { cn, formatCurrency } from "@/lib/utils";

const EMOJIS = ["🧁", "🍓", "🍪", "🍵", "🧋", "📦", "☕", "🍋", "🍰", "🥐", "🍩", "🍫", "🍰", "🥯"];
const GRADIENTS = [
  "from-brand-200 to-brand-500",
  "from-mint-200 to-mint-400",
  "from-butter-200 to-butter-400",
  "from-purple-200 to-purple-400",
  "from-sky-200 to-sky-400",
  "from-rose-200 to-rose-400",
  "from-orange-200 to-orange-400",
  "from-emerald-200 to-emerald-400",
];

export function ProductForm({
  initial,
  categories = [],
}: {
  initial?: DemoProduct;
  categories?: DemoCategory[];
}) {
  const router = useRouter();
  const [name, setName] = React.useState(initial?.name ?? "");
  const [description, setDescription] = React.useState(initial?.description ?? "");
  const [price, setPrice] = React.useState(initial?.price.toString() ?? "");
  const [compareAt, setCompareAt] = React.useState(initial?.compareAtPrice?.toString() ?? "");
  const [stock, setStock] = React.useState(initial?.stock?.toString() ?? "");
  const [categoryId, setCategoryId] = React.useState(initial?.categoryId ?? "");
  const [active, setActive] = React.useState(initial?.active ?? true);
  const [emoji, setEmoji] = React.useState(initial?.emoji ?? "🧁");
  const [gradient, setGradient] = React.useState(initial?.gradient ?? GRADIENTS[0]);
  const [trackStock, setTrackStock] = React.useState(initial?.stock !== null);
  const [saving, setSaving] = React.useState(false);
  const [generating, setGenerating] = React.useState(false);
  const [enhancing, setEnhancing] = React.useState(false);
  const [enhanced, setEnhanced] = React.useState(false);
  // Up to 4 photo slots. Slot 0 is the cover.
  const [photos, setPhotos] = React.useState<(string | null)[]>([null, null, null, null]);
  const fileRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  function onPhotoChange(slot: number, file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image (JPG, PNG, WEBP)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    const url = URL.createObjectURL(file);
    setPhotos((p) => {
      const next = [...p];
      next[slot] = url;
      return next;
    });
    toast.success(slot === 0 ? "Cover photo set" : "Photo added");
  }

  function removePhoto(slot: number) {
    setPhotos((p) => {
      const next = [...p];
      next[slot] = null;
      return next;
    });
  }

  async function enhanceImage() {
    setEnhancing(true);
    try {
      // Demo stub — in production wire to your image AI provider here.
      await new Promise((r) => setTimeout(r, 1500));
      setEnhanced(true);
      toast.success("Image enhanced ✨", {
        description: "Brightness, sharpness, and background cleaned up.",
      });
    } finally {
      setEnhancing(false);
    }
  }

  async function generateDescription() {
    if (!name.trim()) {
      toast.error("Add a product name first — I'll write a description around it");
      return;
    }
    setGenerating(true);
    try {
      // Brief "thinking" delay for an AI feel.
      await new Promise((r) => setTimeout(r, 900));
      const generated = composeDescription(name.trim(), emoji);
      setDescription(generated);
      toast.success("Description ready", { description: "Tweak it to taste." });
    } finally {
      setGenerating(false);
    }
  }

  async function save() {
    if (!name.trim()) return toast.error("Give your product a name");
    if (!price || parseFloat(price) <= 0) return toast.error("Set a price");
    setSaving(true);
    const res = await saveProduct({
      id: initial?.id,
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price) || 0,
      compareAtPrice: compareAt ? parseFloat(compareAt) || null : null,
      stock: trackStock ? parseInt(stock || "0", 10) || 0 : null,
      emoji,
      gradient,
      categoryId: categoryId || null,
      active,
    });
    setSaving(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    toast.success(initial ? "Product updated" : "Product created");
    router.push("/dashboard/products");
    router.refresh();
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Basics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="e.g. Matcha Cloud Latte"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                rows={4}
                placeholder="Make it irresistible. Mention what makes it special."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Button
                variant="ghost"
                size="sm"
                className="mt-2 -ml-2"
                onClick={generateDescription}
                loading={generating}
                leftIcon={<Wand2 className="h-3.5 w-3.5 text-brand-500" />}
              >
                {generating ? "Writing magic…" : "Write it for me"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <CardTitle>Photos</CardTitle>
              <p className="mt-1 text-sm text-ink-500">
                First photo is the cover. Square images work best.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              loading={enhancing}
              onClick={enhanceImage}
              leftIcon={<Wand2 className="h-3.5 w-3.5 text-brand-500" />}
            >
              {enhancing ? "Enhancing…" : "Enhance with AI"}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {photos.map((url, i) => {
                const isCover = i === 0;
                const filled = !!url;
                return (
                  <div
                    key={i}
                    className={cn(
                      "group relative aspect-square overflow-hidden rounded-2xl transition",
                      filled
                        ? "border border-ink-100"
                        : "border-2 border-dashed border-ink-200 bg-ink-50",
                      isCover && filled && enhanced && "ring-2 ring-brand-500 ring-offset-2"
                    )}
                  >
                    {filled ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      </>
                    ) : isCover ? (
                      // Empty cover slot: gradient + emoji fallback so the preview always has something.
                      <div
                        className={cn(
                          "grid h-full w-full place-items-center bg-gradient-to-br text-5xl",
                          gradient
                        )}
                      >
                        {emoji}
                      </div>
                    ) : null}

                    {/* Click-anywhere file picker */}
                    <button
                      type="button"
                      onClick={() => fileRefs.current[i]?.click()}
                      className={cn(
                        "absolute inset-0 grid place-items-center transition",
                        filled
                          ? "bg-ink-950/0 text-white opacity-0 group-hover:bg-ink-950/40 group-hover:opacity-100"
                          : "text-ink-400 hover:text-brand-600"
                      )}
                      aria-label={filled ? "Replace photo" : "Upload photo"}
                    >
                      {!filled && !isCover && (
                        <div className="flex flex-col items-center gap-1">
                          <ImagePlus className="h-5 w-5" />
                          <span className="text-[10px] font-semibold">Upload</span>
                        </div>
                      )}
                      {filled && (
                        <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-ink-900">
                          Replace
                        </span>
                      )}
                    </button>

                    {/* Hidden native input */}
                    <input
                      ref={(el) => {
                        fileRefs.current[i] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => onPhotoChange(i, e.target.files?.[0])}
                    />

                    {/* Badges */}
                    <div className="pointer-events-none absolute right-1.5 top-1.5 flex flex-col items-end gap-1">
                      {isCover && <Badge variant="brand">Cover</Badge>}
                      {isCover && enhanced && (
                        <Badge variant="butter">
                          <Wand2 className="h-2.5 w-2.5" /> AI
                        </Badge>
                      )}
                    </div>

                    {/* Remove (only on non-cover filled slots) */}
                    {filled && !isCover && (
                      <button
                        type="button"
                        onClick={() => removePhoto(i)}
                        className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-ink-700 opacity-0 shadow-soft transition group-hover:opacity-100"
                        aria-label="Remove photo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5">
              <Label>Or pick a vibe (demo mode)</Label>
              <div className="flex flex-wrap gap-2">
                {EMOJIS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setEmoji(e)}
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl border-2 text-xl transition",
                      emoji === e ? "border-brand-500 bg-brand-50 scale-110" : "border-ink-200 hover:border-ink-300"
                    )}
                  >
                    {e}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {GRADIENTS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGradient(g)}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 bg-gradient-to-br transition",
                      g,
                      gradient === g ? "ring-2 ring-brand-500 ring-offset-2 border-white scale-110" : "border-white"
                    )}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                inputMode="decimal"
                placeholder="0.00"
                leftAdornment={<span className="font-semibold">$</span>}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="compare">Compare-at price</Label>
              <Input
                id="compare"
                inputMode="decimal"
                placeholder="Optional"
                leftAdornment={<span className="font-semibold">$</span>}
                value={compareAt}
                onChange={(e) => setCompareAt(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Inventory</CardTitle>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-ink-500">Track stock</span>
              <Switch checked={trackStock} onCheckedChange={setTrackStock} />
            </div>
          </CardHeader>
          {trackStock && (
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="stock">Quantity</Label>
                <Input id="stock" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" placeholder="MCL-001" />
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={cn("flex items-center gap-3 rounded-2xl border-2 p-3 transition", active ? "border-mint-300 bg-mint-50" : "border-ink-200 bg-ink-50")}>
              <Switch checked={active} onCheckedChange={setActive} />
              <div>
                <p className="text-sm font-bold text-ink-900">
                  {active ? "Live on your storefront" : "Hidden from customers"}
                </p>
                <p className="text-xs text-ink-500">
                  {active ? "Customers can see and order this." : "Only you can see this."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              <option value="">Uncategorized</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-3xl border border-ink-100 shadow-card"
            >
              <div className={`grid aspect-square place-items-center bg-gradient-to-br ${gradient} text-7xl`}>
                {emoji}
              </div>
              <div className="p-4">
                <p className="line-clamp-1 text-sm font-bold text-ink-900">
                  {name || "Untitled product"}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-ink-500">
                  {description || "Describe what makes this special..."}
                </p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-base font-extrabold text-brand-600">
                    {formatCurrency(parseFloat(price) || 0)}
                  </span>
                  {compareAt && (
                    <span className="text-xs text-ink-400 line-through">
                      {formatCurrency(parseFloat(compareAt))}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
            <Button variant="ghost" size="sm" className="mt-3 w-full" leftIcon={<Eye className="h-3.5 w-3.5" />}>
              View on storefront
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="sticky bottom-4 col-span-full flex items-center justify-end gap-2 rounded-3xl border border-ink-100 bg-white/90 p-3 backdrop-blur shadow-card">
        <Button variant="ghost" onClick={() => router.push("/dashboard/products")}>
          Cancel
        </Button>
        <Button variant="outline">Save as draft</Button>
        <Button variant="brand" onClick={save} loading={saving}>
          {initial ? "Save changes" : "Create product"}
        </Button>
      </div>
    </div>
  );
}
