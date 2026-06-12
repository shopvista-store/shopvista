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
import { demoCategories, type DemoProduct } from "@/lib/demo/data";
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

export function ProductForm({ initial }: { initial?: DemoProduct }) {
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
    await new Promise((r) => setTimeout(r, 600));
    toast.success(initial ? "Product updated" : "Product created");
    setSaving(false);
    router.push("/dashboard/products");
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
          <CardHeader>
            <CardTitle>Photos</CardTitle>
            <p className="mt-1 text-sm text-ink-500">
              First photo is the cover. Square images work best.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              <div
                className={cn(
                  "relative aspect-square overflow-hidden rounded-2xl border-2 border-ink-100",
                  `bg-gradient-to-br ${gradient}`
                )}
              >
                <div className="grid h-full place-items-center text-5xl">{emoji}</div>
                <div className="absolute right-1.5 top-1.5">
                  <Badge variant="brand">Cover</Badge>
                </div>
              </div>
              {Array.from({ length: 3 }).map((_, i) => (
                <button
                  key={i}
                  className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50 text-ink-400 transition hover:border-brand-300 hover:bg-brand-50/30 hover:text-brand-500"
                >
                  <div className="flex flex-col items-center gap-1">
                    <ImagePlus className="h-5 w-5" />
                    <span className="text-[10px] font-semibold">Upload</span>
                  </div>
                </button>
              ))}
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
              {demoCategories.map((c) => (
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
