"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import SectionShell, { AdminCard, Field, TextInput, TextArea } from "@/components/admin/SectionShell";
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown, Pencil } from "lucide-react";

interface Feature {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

function newFeature(): Feature {
  return { id: crypto.randomUUID(), imageSrc: "", imageAlt: "", title: "", description: "" };
}

function ImagePreview({ src, alt }: { src: string; alt: string }) {
  const [err, setErr] = useState(false);
  useEffect(() => setErr(false), [src]);
  if (!src) return null;
  return err ? (
    <div style={{ marginTop: 8, height: 80, backgroundColor: "#f3f4f6", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#9ca3af" }}>
      Image not found
    </div>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} onError={() => setErr(true)} style={{ marginTop: 8, width: "100%", height: 120, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e2da" }} />
  );
}

export default function FeatureSectionPage() {
  const [items, setItems] = useState<Feature[]>([]);
  const [original, setOriginal] = useState("[]");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const dirty = JSON.stringify(items) !== original;

  useEffect(() => {
    fetch("/api/features")
      .then((r) => r.json())
      .then((data) => {
        const arr: Feature[] = Array.isArray(data) ? data : [];
        setItems(arr);
        setOriginal(JSON.stringify(arr));
        if (arr.length > 0) setExpandedId(arr[0].id);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function update(id: string, key: keyof Feature, val: string) {
    setItems((prev) => prev.map((f) => (f.id === id ? { ...f, [key]: val } : f)));
  }
  function remove(id: string) {
    setItems((prev) => {
      const next = prev.filter((f) => f.id !== id);
      if (expandedId === id) setExpandedId(next[0]?.id ?? null);
      return next;
    });
  }
  function moveUp(idx: number) {
    if (idx === 0) return;
    setItems((prev) => { const c = [...prev]; [c[idx - 1], c[idx]] = [c[idx], c[idx - 1]]; return c; });
  }
  function moveDown(idx: number) {
    setItems((prev) => {
      if (idx === prev.length - 1) return prev;
      const c = [...prev]; [c[idx], c[idx + 1]] = [c[idx + 1], c[idx]]; return c;
    });
  }
  function add() {
    const f = newFeature();
    setItems((prev) => [...prev, f]);
    setExpandedId(f.id);
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      });
      if (!res.ok) throw new Error("Save failed");
      setOriginal(JSON.stringify(items));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200 }}>
        <div style={{ width: 32, height: 32, border: "3px solid #c8f135", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
      </div>
    );
  }

  return (
    <SectionShell
      title="Feature Section"
      description="Manage feature cards shown on the homepage. Click a card to expand and edit."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      {/* Edit in full editor link */}
      <div style={{ marginBottom: 20 }}>
        <Link
          href="/admin/feature-section/editor"
          style={{ fontSize: 13, color: "#6b7280", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#0d0d0d")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
        >
          <Pencil size={14} /> Open rich text editor for individual cards
        </Link>
      </div>

      {items.map((feat, idx) => {
        const expanded = expandedId === feat.id;
        return (
          <div
            key={feat.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              border: "1px solid #e5e2da",
              marginBottom: 12,
              overflow: "hidden",
              borderLeft: expanded ? "4px solid #c8f135" : "4px solid transparent",
              transition: "border-color 0.2s",
            }}
          >
            {/* Collapsed header */}
            <div
              style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
              onClick={() => setExpandedId(expanded ? null : feat.id)}
            >
              <GripVertical size={16} style={{ color: "#d1d5db", flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#0d0d0d", fontFamily: "'DM Sans', sans-serif" }}>
                {feat.title || <span style={{ color: "#9ca3af" }}>Untitled feature</span>}
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                <button onClick={(e) => { e.stopPropagation(); moveUp(idx); }} style={{ background: "none", border: "none", cursor: idx === 0 ? "not-allowed" : "pointer", color: idx === 0 ? "#e5e2da" : "#6b7280", padding: 4 }}>
                  <ChevronUp size={14} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); moveDown(idx); }} style={{ background: "none", border: "none", cursor: idx === items.length - 1 ? "not-allowed" : "pointer", color: idx === items.length - 1 ? "#e5e2da" : "#6b7280", padding: 4 }}>
                  <ChevronDown size={14} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); remove(feat.id); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", padding: 4 }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Expanded body */}
            {expanded && (
              <div style={{ padding: "0 20px 20px 20px", borderTop: "1px solid #f0ede8" }}>
                <div style={{ paddingTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field label="Title">
                      <TextInput value={feat.title} onChange={(v) => update(feat.id, "title", v)} placeholder="Feature title" />
                    </Field>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field label="Description">
                      <TextArea value={feat.description} onChange={(v) => update(feat.id, "description", v)} placeholder="Short description…" rows={3} />
                    </Field>
                  </div>
                  <Field label="Image URL">
                    <TextInput value={feat.imageSrc} onChange={(v) => update(feat.id, "imageSrc", v)} placeholder="/assets/feat.jpg or https://…" />
                    <ImagePreview src={feat.imageSrc} alt={feat.imageAlt} />
                  </Field>
                  <Field label="Image Alt Text">
                    <TextInput value={feat.imageAlt} onChange={(v) => update(feat.id, "imageAlt", v)} placeholder="Describe the image for accessibility" />
                  </Field>
                  <div style={{ gridColumn: "1 / -1", paddingTop: 8 }}>
                    <Link href={`/admin/feature-section/editor/${feat.id}`} style={{ fontSize: 13, fontWeight: 600, color: "#0d0d0d", backgroundColor: "#f7f6f2", border: "1px solid #e5e2da", borderRadius: 10, padding: "8px 16px", textDecoration: "none", display: "inline-block" }}>
                      Open rich text editor →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button
        onClick={add}
        style={{
          display: "flex", alignItems: "center", gap: 8, backgroundColor: "#fff", border: "2px dashed #e5e2da",
          borderRadius: 16, padding: "16px 24px", fontSize: 14, fontWeight: 600, color: "#6b7280",
          cursor: "pointer", width: "100%", fontFamily: "'DM Sans', sans-serif",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#c8f135"; e.currentTarget.style.color = "#0d0d0d"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e2da"; e.currentTarget.style.color = "#6b7280"; }}
      >
        <Plus size={16} /> Add Feature Card
      </button>
    </SectionShell>
  );
}
