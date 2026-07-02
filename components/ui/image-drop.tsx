"use client";

import * as React from "react";
import { ImagePlus, Trash2, Upload, Loader2, Link as LinkIcon } from "lucide-react";
import { toast } from "sonner";
import { uploadStoreAsset } from "@/app/dashboard/upload-action";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  aspect?: "square" | "video" | "wide";
  label?: string;
  accept?: string;
  className?: string;
}

/**
 * Drag-drop + click-to-upload image field.
 * Uploads to Supabase Storage via a server action and sets the returned
 * public URL as the value. Also accepts a pasted URL fallback.
 */
export function ImageDrop({ value, onChange, aspect = "square", label, accept = "image/*", className }: Props) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [showUrl, setShowUrl] = React.useState(false);
  const [urlValue, setUrlValue] = React.useState(value);

  React.useEffect(() => setUrlValue(value), [value]);

  const aspectClass =
    aspect === "square" ? "aspect-square" : aspect === "video" ? "aspect-video" : "aspect-[16/6]";

  async function handleFile(file: File) {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Image must be under 8 MB");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await uploadStoreAsset(fd);
      if (res.error) {
        toast.error(res.error);
        return;
      }
      if (res.url) {
        onChange(res.url);
        toast.success("Uploaded");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <p className="text-xs font-semibold text-ink-700">{label}</p>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group relative w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition",
          aspectClass,
          dragging
            ? "border-brand-500 bg-brand-50"
            : value
              ? "border-solid border-ink-100 bg-ink-50"
              : "border-ink-200 bg-ink-50 hover:border-ink-400"
        )}
      >
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink-950/0 transition group-hover:bg-ink-950/40" />
            <div className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
              <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink-900 shadow">
                {uploading ? "Uploading…" : "Replace"}
              </span>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-ink-500">
            {uploading ? (
              <>
                <Loader2 className="h-6 w-6 animate-spin" />
                <p className="text-xs font-semibold">Uploading…</p>
              </>
            ) : (
              <>
                <ImagePlus className="h-6 w-6" />
                <p className="text-xs font-semibold">
                  Click or drop an image
                </p>
                <p className="text-[10px] text-ink-400">JPG / PNG / WEBP — up to 8 MB</p>
              </>
            )}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2.5 py-1 font-semibold text-ink-700 hover:bg-ink-200"
        >
          <Upload className="h-3 w-3" /> Upload
        </button>
        <button
          type="button"
          onClick={() => setShowUrl((s) => !s)}
          className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2.5 py-1 font-semibold text-ink-700 hover:bg-ink-200"
        >
          <LinkIcon className="h-3 w-3" /> Paste URL
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 font-semibold text-red-600 hover:bg-red-100"
          >
            <Trash2 className="h-3 w-3" /> Remove
          </button>
        )}
      </div>

      {showUrl && (
        <div className="flex gap-2">
          <input
            type="url"
            placeholder="https://…"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            className="flex-1 rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-xs text-ink-900 placeholder:text-ink-400 focus:border-ink-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              onChange(urlValue);
              setShowUrl(false);
            }}
            className="rounded-xl bg-ink-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-ink-950"
          >
            Set
          </button>
        </div>
      )}
    </div>
  );
}
