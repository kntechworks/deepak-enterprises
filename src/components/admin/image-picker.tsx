"use client";

import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Photo } from "@/components/photo";
import { btnGhost, fieldClass } from "@/lib/format";
import { uploadCatalogImage } from "@/lib/mutations";

export function ImagePicker({
  images,
  onChange,
  folder,
  multiple = true,
}: {
  images: string[];
  onChange: (images: string[]) => void;
  folder: string;
  multiple?: boolean;
}) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  function add(next: string) {
    const clean = next.trim();
    if (!clean) return;
    onChange(multiple ? [...images, clean] : [clean]);
    setUrl("");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const uploaded = await uploadCatalogImage(file, folder);
      add(uploaded);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {images.map((src, index) => (
          <div key={`${src}-${index}`} className="border border-line bg-paper p-2">
            <div className="aspect-[4/3] overflow-hidden bg-gold-soft">
              <Photo src={src} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="mt-2 flex justify-between gap-2">
              <button type="button" className="text-xs text-muted" onClick={() => onChange(images.filter((_, item) => item !== index))}>
                Remove
              </button>
              <span className="flex gap-2">
                <button
                  type="button"
                  className="text-xs text-gold-deep"
                  disabled={index === 0}
                  onClick={() => {
                    const next = images.slice();
                    const [item] = next.splice(index, 1);
                    next.splice(index - 1, 0, item);
                    onChange(next);
                  }}
                >
                  Up
                </button>
                <button
                  type="button"
                  className="text-xs text-gold-deep"
                  disabled={index === images.length - 1}
                  onClick={() => {
                    const next = images.slice();
                    const [item] = next.splice(index, 1);
                    next.splice(index + 1, 0, item);
                    onChange(next);
                  }}
                >
                  Down
                </button>
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Paste an image link"
          className={fieldClass}
        />
        <button type="button" className={btnGhost} onClick={() => add(url)}>
          Add link
        </button>
        <label className={`${btnGhost} cursor-pointer`}>
          <ImagePlus size={16} />
          {uploading ? "Uploading…" : "Upload"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(event) => {
              void onFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
      </div>
      {error ? (
        <p className="mt-2 flex items-start gap-2 text-sm text-gold-deep">
          <Trash2 size={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
