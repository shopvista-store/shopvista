"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Search, ExternalLink, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { toast } from "sonner";
import { adminCreateStore, adminDeleteStore } from "./actions";
import { formatCurrency } from "@/lib/utils";

interface AdminStoreRow {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  published: boolean;
  products: number;
  orders: number;
  revenue: number;
  createdAt: string;
}

export function StoresClient({ initial }: { initial: AdminStoreRow[] }) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [pending, setPending] = React.useState<string | null>(null);

  const filtered = initial.filter(
    (s) =>
      !query ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.slug.includes(query.toLowerCase())
  );

  async function remove(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This removes the store, products, and orders.`)) return;
    setPending(id);
    const res = await adminDeleteStore(id);
    setPending(null);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    toast.success("Store deleted");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            All stores
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {initial.length} {initial.length === 1 ? "store" : "stores"} on the platform.
          </p>
        </div>
        <Button variant="brand" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setCreateOpen(true)}>
          Create store
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <Input
            leftAdornment={<Search className="h-4 w-4" />}
            placeholder="Search by name or slug…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-ink-500">
              No stores yet — click "Create store" to add the first one.
            </div>
          ) : (
            <div className="divide-y divide-ink-100">
              {filtered.map((s) => (
                <div key={s.id} className="grid grid-cols-12 items-center gap-3 px-5 py-3.5">
                  <div className="col-span-12 flex items-center gap-3 sm:col-span-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-lg">
                      {s.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink-900">{s.name}</p>
                      <p className="truncate font-mono text-xs text-ink-500">ohp.co/{s.slug}</p>
                    </div>
                  </div>
                  <div className="hidden text-right text-sm font-semibold tabular-nums text-ink-700 sm:col-span-1 sm:block">
                    {s.products}
                  </div>
                  <div className="hidden text-right text-sm font-semibold tabular-nums text-ink-700 sm:col-span-2 sm:block">
                    {s.orders}
                  </div>
                  <div className="col-span-6 text-right sm:col-span-2">
                    <p className="text-sm font-bold tabular-nums text-ink-900">{formatCurrency(s.revenue)}</p>
                  </div>
                  <div className="col-span-3 flex justify-center sm:col-span-1">
                    <Badge variant={s.published ? "mint" : "default"}>
                      {s.published ? "Live" : "Hidden"}
                    </Badge>
                  </div>
                  <div className="col-span-3 flex justify-end gap-1 sm:col-span-1">
                    <Link href={`/${s.slug}`} target="_blank" aria-label="Open store">
                      <Button variant="ghost" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Dropdown
                      trigger={
                        <Button variant="ghost" size="icon" aria-label="More" loading={pending === s.id}>
                          ⋯
                        </Button>
                      }
                    >
                      <DropdownItem>
                        <Link href={`/${s.slug}`} target="_blank">View storefront</Link>
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem destructive onClick={() => remove(s.id, s.name)}>
                        <Trash2 className="h-3.5 w-3.5" /> Delete store
                      </DropdownItem>
                    </Dropdown>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <CreateStoreModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => {
          setCreateOpen(false);
          router.refresh();
        }}
      />
    </div>
  );
}

function CreateStoreModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [ownerEmail, setOwnerEmail] = React.useState("");
  const [ownerName, setOwnerName] = React.useState("");
  const [name, setName] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [emoji, setEmoji] = React.useState("🛍️");
  const [whatsapp, setWhatsapp] = React.useState("");
  const [instagram, setInstagram] = React.useState("");
  const [facebook, setFacebook] = React.useState("");
  const [currency, setCurrency] = React.useState("USD");
  const [saving, setSaving] = React.useState(false);
  const [tempPassword, setTempPassword] = React.useState<string | null>(null);

  async function submit() {
    setSaving(true);
    const res = await adminCreateStore({
      ownerEmail,
      ownerName,
      name,
      slug: slug || name,
      emoji,
      whatsapp,
      instagram,
      facebook,
      currency,
    });
    setSaving(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    toast.success(`Store created: ohp.co/${res.slug}`);
    if (res.tempPassword) {
      setTempPassword(res.tempPassword);
      return; // keep modal open to show password
    }
    reset();
    onCreated();
  }

  function reset() {
    setOwnerEmail("");
    setOwnerName("");
    setName("");
    setSlug("");
    setEmoji("🛍️");
    setWhatsapp("");
    setInstagram("");
    setFacebook("");
    setCurrency("USD");
    setTempPassword(null);
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title="Create a store"
      description="Owner gets a Supabase account they can sign in to."
    >
      {tempPassword ? (
        <div className="space-y-3">
          <div className="rounded-2xl border border-mint-200 bg-mint-50 p-4 text-sm text-mint-900">
            <p className="font-bold">Account created.</p>
            <p className="mt-1">Share these with the seller:</p>
            <ul className="mt-2 list-disc pl-5 text-xs">
              <li>Email: {ownerEmail}</li>
              <li>
                Temporary password:{" "}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono">{tempPassword}</code>
              </li>
            </ul>
            <p className="mt-2 text-xs text-mint-800/80">
              They'll be prompted to change it on first sign-in.
            </p>
          </div>
          <Button
            variant="brand"
            size="md"
            className="w-full"
            onClick={() => {
              reset();
              onCreated();
            }}
          >
            Done
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              Owner email
            </p>
            <Input
              placeholder="seller@example.com"
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              Owner name (optional)
            </p>
            <Input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              Store name
            </p>
            <Input
              placeholder="e.g. Sugar Cloud Bakery"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              URL slug (optional)
            </p>
            <Input
              placeholder="auto from name"
              leftAdornment={<span className="font-mono text-xs">ohp.co/</span>}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              Logo emoji
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["🛍️", "🧁", "☕", "🌿", "👕", "💅", "🍔", "📸", "🎨", "🎧", "🐾", "💐"].map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`grid h-9 w-9 place-items-center rounded-lg border-2 text-lg transition ${
                    emoji === e ? "border-ink-900 bg-ink-50" : "border-ink-200 hover:border-ink-300"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">
              Chat channels — at least one
            </p>
            <div className="space-y-2">
              <Input
                placeholder="WhatsApp · +1 555 123 4567"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
              <Input
                placeholder="Instagram handle"
                leftAdornment={<span className="font-mono text-xs">@</span>}
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
              />
              <Input
                placeholder="Facebook page or username"
                leftAdornment={<span className="font-mono text-xs">/</span>}
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
              />
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink-500">Currency</p>
            <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="AED">AED</option>
            </Select>
          </div>
          <Button variant="brand" size="md" className="w-full" loading={saving} onClick={submit}>
            Create store (Free plan)
          </Button>
        </div>
      )}
    </Modal>
  );
}
