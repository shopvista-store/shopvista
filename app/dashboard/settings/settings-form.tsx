"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Save, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import {
  WhatsAppIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { saveStoreSettings } from "@/app/dashboard/actions";

export interface SettingsInitial {
  name: string;
  slug: string;
  description: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  telegram: string;
  currency: string;
  published: boolean;
  emoji: string;
  themeColor: string;
}

export function SettingsForm({ initial }: { initial: SettingsInitial }) {
  const router = useRouter();
  const [name, setName] = React.useState(initial.name);
  const [slug, setSlug] = React.useState(initial.slug);
  const [description, setDescription] = React.useState(initial.description);
  const [whatsapp, setWhatsapp] = React.useState(initial.whatsapp);
  const [instagram, setInstagram] = React.useState(initial.instagram);
  const [facebook, setFacebook] = React.useState(initial.facebook);
  const [tiktok, setTiktok] = React.useState(initial.tiktok);
  const [telegram, setTelegram] = React.useState(initial.telegram);
  const [currency, setCurrency] = React.useState(initial.currency);
  const [published, setPublished] = React.useState(initial.published);
  const [saving, setSaving] = React.useState(false);

  async function save() {
    if (!name.trim()) return toast.error("Store name is required");
    if (!slug.trim()) return toast.error("Store URL is required");
    setSaving(true);
    const res = await saveStoreSettings({
      name: name.trim(),
      slug: slug.trim(),
      description: description.trim(),
      whatsapp,
      instagram,
      facebook,
      tiktok,
      telegram,
      currency,
      published,
      emoji: initial.emoji,
      themeColor: initial.themeColor,
    });
    setSaving(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    toast.success("Settings saved");
    router.refresh();
  }

  return (
    <div className="space-y-6">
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
                <Textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div>
                <Label>Currency</Label>
                <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  <option value="USD">USD — US Dollar</option>
                  <option value="EUR">EUR — Euro</option>
                  <option value="GBP">GBP — British Pound</option>
                  <option value="AED">AED — UAE Dirham</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order channels</CardTitle>
              <p className="mt-1 text-sm text-ink-500">
                Where customers can send orders. At least one is required.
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
                icon={<FacebookIcon className="h-5 w-5 text-white" />}
                iconBg={platformBrand.facebook.bg}
                name="Facebook Messenger"
                value={facebook}
                onChange={setFacebook}
                placeholder="page or username"
                prefix="/"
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
                icon={<span className="text-white text-base">✈️</span>}
                iconBg="bg-sky-500"
                name="Telegram"
                value={telegram}
                onChange={setTelegram}
                placeholder="username"
                prefix="@"
              />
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
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 rounded-2xl bg-ink-50 p-3 text-sm transition hover:bg-ink-100"
              >
                <span className="flex-1 truncate font-semibold text-ink-900">ohp.co/{slug}</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-500" />
              </a>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="sticky bottom-4 flex items-center justify-end gap-2 rounded-3xl border border-ink-100 bg-white/90 p-3 backdrop-blur shadow-card">
        <Button
          variant="brand"
          loading={saving}
          leftIcon={<Save className="h-3.5 w-3.5" />}
          onClick={save}
        >
          Save changes
        </Button>
      </div>
    </div>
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
