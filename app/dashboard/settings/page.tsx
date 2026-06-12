"use client";

import * as React from "react";
import { Save, Globe, Phone, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  XIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

const COLORS = [
  "#12b76a", // green (brand)
  "#10b981", // emerald
  "#0ea5e9", // sky
  "#8b5cf6", // violet
  "#f43f5e", // rose
  "#f97316", // orange
  "#facc15", // yellow
  "#ec4899", // pink
  "#101828", // ink-900
];

export default function SettingsPage() {
  const [tab, setTab] = React.useState("store");
  const [color, setColor] = React.useState("#12b76a");
  const [confirmDelete, setConfirmDelete] = React.useState(false);
  const [name, setName] = React.useState("Sugar Cloud Bakery");
  const [slug, setSlug] = React.useState("sugarcloud");
  const [bio, setBio] = React.useState("Tiny-batch pastries, dropped daily by 9am.");
  const [whatsapp, setWhatsapp] = React.useState("+15551234567");
  const [telegram, setTelegram] = React.useState("sugarcloud");
  const [instagram, setInstagram] = React.useState("sugarcloud");
  const [tiktok, setTiktok] = React.useState("sugarcloud");
  const [facebook, setFacebook] = React.useState("sugarcloud");
  const [twitterx, setTwitterx] = React.useState("");
  const [published, setPublished] = React.useState(true);
  const [domain, setDomain] = React.useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">
          Configure your store, payments, and channels.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="w-full overflow-x-auto no-scrollbar">
          <TabsTrigger value="store">Store</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="shipping">Shipping</TabsTrigger>
          <TabsTrigger value="integrations">Channels</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="store">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Store info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Store name</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div>
                    <Label>URL handle</Label>
                    <Input
                      leftAdornment={<span className="font-semibold">ohp.co/</span>}
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.replace(/[^a-z0-9-]/g, ""))}
                    />
                  </div>
                  <div>
                    <Label>Bio</Label>
                    <Textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Currency</Label>
                      <Select defaultValue="USD">
                        <option value="USD">USD — US Dollar</option>
                        <option value="EUR">EUR — Euro</option>
                        <option value="GBP">GBP — British Pound</option>
                        <option value="AED">AED — UAE Dirham</option>
                      </Select>
                    </div>
                    <div>
                      <Label>Time zone</Label>
                      <Select defaultValue="LA">
                        <option value="LA">Los Angeles</option>
                        <option value="NY">New York</option>
                        <option value="LDN">London</option>
                        <option value="DXB">Dubai</option>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Custom domain</CardTitle>
                  <p className="mt-1 text-sm text-ink-500">
                    Available on Studio and above. Point a CNAME at ohp.co.
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input
                    leftAdornment={<Globe className="h-4 w-4" />}
                    placeholder="shop.sugarcloud.com"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                  />
                  <div className="rounded-2xl bg-ink-50 p-3 text-xs">
                    <p className="font-bold text-ink-900">DNS setup</p>
                    <p className="mt-1 text-ink-600">Add a CNAME record:</p>
                    <pre className="mt-2 overflow-x-auto rounded-xl bg-white p-3 font-mono text-[11px]">
                      shop.sugarcloud.com  CNAME  proxy.ohp.co
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Visibility</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3 rounded-2xl border-2 border-mint-300 bg-mint-50 p-3">
                    <Switch checked={published} onCheckedChange={setPublished} />
                    <div>
                      <p className="text-sm font-bold text-ink-900">
                        {published ? "Your store is live" : "Hidden from the world"}
                      </p>
                      <p className="text-xs text-ink-600">
                        {published ? "Anyone with the link can shop." : "Only you can view it."}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`/${slug}`}
                    target="_blank"
                    className="mt-3 flex items-center gap-2 rounded-2xl bg-ink-50 p-3 text-sm transition hover:bg-ink-100"
                  >
                    <Globe className="h-4 w-4 text-ink-500" />
                    <span className="flex-1 truncate font-semibold text-ink-900">ohp.co/{slug}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink-500" />
                  </a>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-red-50/50">
                <CardHeader>
                  <CardTitle className="text-red-700">Danger zone</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full"
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete this store
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="branding">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Brand colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Accent color</Label>
                  <div className="flex flex-wrap gap-2">
                    {COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        style={{ background: c }}
                        className={`h-10 w-10 rounded-2xl shadow-soft transition ${
                          color === c ? "ring-4 ring-ink-900/20 scale-110" : ""
                        }`}
                      />
                    ))}
                    <label className="grid h-10 w-10 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-ink-200 text-ink-500 hover:border-ink-300">
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="absolute h-0 w-0 opacity-0"
                      />
                      <Globe className="h-4 w-4" />
                    </label>
                  </div>
                </div>
                <div>
                  <Label>Logo</Label>
                  <div className="flex items-center gap-3">
                    <div
                      className="grid h-20 w-20 place-items-center rounded-3xl text-4xl shadow-soft"
                      style={{ background: color }}
                    >
                      🧁
                    </div>
                    <div>
                      <Button variant="outline" size="sm">Upload logo</Button>
                      <p className="mt-1 text-[11px] text-ink-500">SVG, PNG. 512×512 recommended.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <Label>Cover image</Label>
                  <button
                    className="grid h-32 w-full place-items-center rounded-2xl border-2 border-dashed border-ink-200 text-ink-400 transition hover:border-brand-300 hover:bg-brand-50/30"
                    style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}
                  >
                    <span className="text-sm font-semibold text-white/90">Drop cover image here</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Live preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-3xl border border-ink-100 shadow-card">
                  <div className="h-24 px-4 pt-5" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">@{slug}</p>
                    <p className="text-base font-extrabold text-white">{name}</p>
                  </div>
                  <div className="relative px-4 pb-4">
                    <div
                      className="absolute -top-7 grid h-12 w-12 place-items-center rounded-2xl border-4 border-white text-xl shadow-md"
                      style={{ background: color }}
                    >
                      🧁
                    </div>
                    <div className="pt-7">
                      <p className="text-xs text-ink-500">{bio}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PaymentCard provider="Stripe" desc="Cards, Apple Pay, Google Pay" connected emoji="💳" />
            <PaymentCard provider="PayPal" desc="Accept PayPal & Venmo" emoji="🅿️" />
            <PaymentCard provider="Cash on delivery" desc="Pay when it arrives" connected emoji="💵" />
            <PaymentCard provider="Bank transfer" desc="Wire transfers, ACH" emoji="🏦" />
          </div>
        </TabsContent>

        <TabsContent value="shipping">
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Shipping zones</CardTitle>
                <p className="mt-1 text-sm text-ink-500">Set rates by region.</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint-100 text-xl">🏙️</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink-900">Local — within 5mi</p>
                    <p className="text-xs text-ink-500">Free over $25, otherwise $4 flat</p>
                  </div>
                  <Switch checked />
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-butter-100 text-xl">🇺🇸</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink-900">Domestic — USA</p>
                    <p className="text-xs text-ink-500">$8 flat, free over $75</p>
                  </div>
                  <Switch checked />
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-100 text-xl">🌍</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink-900">International</p>
                    <p className="text-xs text-ink-500">$24 base + $2/lb</p>
                  </div>
                  <Switch />
                </div>
                <Button variant="outline" size="sm" className="w-full">+ Add zone</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="integrations">
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Order channels</CardTitle>
                <p className="mt-1 text-sm text-ink-500">
                  Where orders land. Use any combination.
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <ChannelRow
                  icon={<WhatsAppIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.whatsapp.bg}
                  name="WhatsApp"
                  value={whatsapp}
                  onChange={setWhatsapp}
                  placeholder="+1 555 123 4567"
                  badge="Recommended"
                />
                <ChannelRow
                  icon={<TelegramIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.telegram.bg}
                  name="Telegram"
                  value={telegram}
                  onChange={setTelegram}
                  placeholder="username"
                  prefix="@"
                />
                <ChannelRow
                  icon={<InstagramIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.instagram.bg}
                  name="Instagram"
                  value={instagram}
                  onChange={setInstagram}
                  placeholder="username"
                  prefix="@"
                />
                <ChannelRow
                  icon={<TikTokIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.tiktok.bg}
                  name="TikTok"
                  value={tiktok}
                  onChange={setTiktok}
                  placeholder="username"
                  prefix="@"
                />
                <ChannelRow
                  icon={<FacebookIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.facebook.bg}
                  name="Facebook"
                  value={facebook}
                  onChange={setFacebook}
                  placeholder="page or username"
                  prefix="/"
                />
                <ChannelRow
                  icon={<XIcon className="h-5 w-5 text-white" />}
                  iconBg={platformBrand.x.bg}
                  name="X (Twitter)"
                  value={twitterx}
                  onChange={setTwitterx}
                  placeholder="username"
                  prefix="@"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Other integrations</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  ["📊", "Google Analytics", "Track visitors"],
                  ["📧", "Mailchimp", "Email marketing"],
                  ["🎯", "Meta Pixel", "Run ads"],
                  ["🤖", "Zapier", "Connect anything"],
                ].map(([emoji, name, desc]) => (
                  <button
                    key={name}
                    className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3 text-left transition hover:border-brand-200 hover:bg-brand-50/30"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-xl">{emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink-900">{name}</p>
                      <p className="text-xs text-ink-500">{desc}</p>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Current plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-5 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/70">Starter</p>
                  <p className="font-display text-3xl font-black">Free forever</p>
                  <p className="mt-1 text-sm text-white/80">Unlimited products & orders. Never expires.</p>
                </div>
                <Button variant="secondary" className="bg-white text-ink-900 hover:bg-ink-50">
                  Upgrade
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {tab !== "billing" && (
        <div className="sticky bottom-4 flex items-center justify-end gap-2 rounded-3xl border border-ink-100 bg-white/90 p-3 backdrop-blur shadow-card">
          <Button variant="ghost">Discard</Button>
          <Button
            variant="brand"
            leftIcon={<Save className="h-3.5 w-3.5" />}
            onClick={() => toast.success("Settings saved")}
          >
            Save changes
          </Button>
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          toast.success("Store scheduled for deletion");
          setConfirmDelete(false);
        }}
        title="Delete this store?"
        description="Your storefront, products, and order history will be permanently removed. This cannot be undone."
        confirmLabel="Delete store"
      />
    </div>
  );
}

function PaymentCard({
  provider,
  desc,
  connected,
  emoji,
}: {
  provider: string;
  desc: string;
  connected?: boolean;
  emoji: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-5">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-100 text-2xl">{emoji}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold text-ink-900">{provider}</p>
            {connected && <Badge variant="mint">Connected</Badge>}
          </div>
          <p className="text-xs text-ink-500">{desc}</p>
        </div>
        <Button variant={connected ? "outline" : "brand"} size="sm">
          {connected ? "Manage" : "Connect"}
        </Button>
      </CardContent>
    </Card>
  );
}

function ChannelRow({
  icon,
  iconBg,
  name,
  value,
  onChange,
  placeholder,
  badge,
  prefix,
}: {
  icon: React.ReactNode;
  iconBg: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  badge?: string;
  prefix?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3 transition hover:border-ink-200">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl shadow-soft ${iconBg}`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-ink-900">{name}</p>
          {badge && <Badge variant="brand">{badge}</Badge>}
        </div>
        <div className="mt-1">
          <Input
            className="!h-9"
            leftAdornment={prefix ? <span className="font-semibold">{prefix}</span> : undefined}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
