"use client";

import React, { useEffect, useState } from "react";
import SectionShell, {
  AdminCard,
  Field,
  TextInput,
  TextArea,
} from "@/components/admin/SectionShell";
import { Plus, X } from "lucide-react";

interface SeoData {
  siteTitle: string;
  metaDescription: string;
  ogImage: string;
  twitterHandle: string;
  canonicalUrl: string;
  keywords: string[];
}

const DEFAULT: SeoData = {
  siteTitle: "",
  metaDescription: "",
  ogImage: "",
  twitterHandle: "",
  canonicalUrl: "",
  keywords: [],
};

const MAX_META = 160;

export default function SeoSettingsPage() {
  const [data, setData] = useState<SeoData>(DEFAULT);
  const [original, setOriginal] = useState(JSON.stringify(DEFAULT));
  const [keywordInput, setKeywordInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [ogError, setOgError] = useState(false);

  const dirty = JSON.stringify(data) !== original;

  useEffect(() => {
    fetch("/api/seo-settings")
      .then((r) => r.json())
      .then((res) => {
        const d: SeoData = {
          ...DEFAULT,
          ...(res?.data ?? {}),
          keywords: res?.data?.keywords ?? [],
        };
        setData(d);
        setOriginal(JSON.stringify(d));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const set = (key: keyof Omit<SeoData, "keywords">) => (val: string) =>
    setData((prev) => ({ ...prev, [key]: val }));

  function addKeyword() {
    const kw = keywordInput.trim();
    if (kw && !data.keywords.includes(kw)) {
      setData((prev) => ({ ...prev, keywords: [...prev.keywords, kw] }));
    }
    setKeywordInput("");
  }

  function removeKeyword(kw: string) {
    setData((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== kw),
    }));
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/seo-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Save failed");
      setOriginal(JSON.stringify(data));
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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 200,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            border: "3px solid #c8f135",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.7s linear infinite",
          }}
        />
      </div>
    );
  }

  const metaLen = data.metaDescription.length;

  return (
    <SectionShell
      title="SEO Settings"
      description="Configure meta tags, Open Graph image, Twitter card and keywords."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      <AdminCard label="Basic">
        <Field label="Site Title">
          <TextInput
            value={data.siteTitle}
            onChange={set("siteTitle")}
            placeholder="e.g. webMistri — Build Better Web Apps"
          />
        </Field>
        <Field label={`Meta Description (${metaLen}/${MAX_META})`}>
          <TextArea
            value={data.metaDescription}
            onChange={(v) => set("metaDescription")(v.slice(0, MAX_META))}
            placeholder="Concise page description for search engines…"
            rows={3}
          />
          <div
            style={{
              height: 4,
              backgroundColor: "#f0ede8",
              borderRadius: 4,
              marginTop: 8,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min((metaLen / MAX_META) * 100, 100)}%`,
                backgroundColor: metaLen > 145 ? "#f59e0b" : "#c8f135",
                borderRadius: 4,
                transition: "width 0.2s",
              }}
            />
          </div>
        </Field>
        <Field label="Canonical URL">
          <TextInput
            value={data.canonicalUrl}
            onChange={set("canonicalUrl")}
            placeholder="https://webmistri.com"
          />
        </Field>
      </AdminCard>

      <AdminCard label="Open Graph / Social">
        <Field label="OG Image URL">
          <TextInput
            value={data.ogImage}
            onChange={(v) => {
              set("ogImage")(v);
              setOgError(false);
            }}
            placeholder="https://webmistri.com/og.png"
          />
        </Field>
        {data.ogImage && (
          <div style={{ marginTop: 12 }}>
            {ogError ? (
              <div
                style={{
                  width: "100%",
                  height: 120,
                  backgroundColor: "#f3f4f6",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#9ca3af",
                  fontSize: 13,
                }}
              >
                Image not found
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={data.ogImage}
                alt="OG preview"
                onError={() => setOgError(true)}
                style={{
                  width: "100%",
                  maxHeight: 200,
                  objectFit: "cover",
                  borderRadius: 10,
                  border: "1px solid #e5e2da",
                }}
              />
            )}
          </div>
        )}
        <Field label="Twitter Handle">
          <TextInput
            value={data.twitterHandle}
            onChange={set("twitterHandle")}
            placeholder="@webmistri"
          />
        </Field>
      </AdminCard>

      <AdminCard label="Keywords">
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && (e.preventDefault(), addKeyword())
            }
            placeholder="Type a keyword and press Enter"
            style={{
              flex: 1,
              padding: "10px 14px",
              fontSize: 14,
              borderRadius: 10,
              border: "1px solid #e5e2da",
              fontFamily: "'DM Sans', sans-serif",
              outline: "none",
            }}
          />
          <button
            onClick={addKeyword}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: "#c8f135",
              border: "none",
              borderRadius: 10,
              padding: "10px 16px",
              fontSize: 13,
              fontWeight: 600,
              color: "#0d0d0d",
              cursor: "pointer",
            }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {data.keywords.map((kw) => (
            <span
              key={kw}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#f7f6f2",
                border: "1px solid #e5e2da",
                borderRadius: 999,
                padding: "4px 12px",
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                color: "#374151",
              }}
            >
              {kw}
              <button
                onClick={() => removeKeyword(kw)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#9ca3af",
                  padding: 0,
                  lineHeight: 1,
                }}
              >
                <X size={12} />
              </button>
            </span>
          ))}
          {data.keywords.length === 0 && (
            <span style={{ fontSize: 13, color: "#9ca3af" }}>
              No keywords added yet.
            </span>
          )}
        </div>
      </AdminCard>
    </SectionShell>
  );
}
