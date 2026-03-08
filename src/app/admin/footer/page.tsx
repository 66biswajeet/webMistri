"use client";

import React, { useEffect, useState } from "react";
import SectionShell, {
  AdminCard,
  Field,
  TextInput,
} from "@/components/admin/SectionShell";
import { Plus, Trash2 } from "lucide-react";

interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

interface FooterData {
  copyright: string;
  tagline: string;
  email: string;
  phone: string;
  socialLinks: SocialLink[];
}

const DEFAULT: FooterData = {
  copyright: "",
  tagline: "",
  email: "",
  phone: "",
  socialLinks: [],
};

function newLink(): SocialLink {
  return { id: crypto.randomUUID(), platform: "", url: "" };
}

export default function FooterPage() {
  const [data, setData] = useState<FooterData>(DEFAULT);
  const [original, setOriginal] = useState(JSON.stringify(DEFAULT));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const dirty = JSON.stringify(data) !== original;

  useEffect(() => {
    fetch("/api/footer")
      .then((r) => r.json())
      .then((res) => {
        const d: FooterData = {
          ...DEFAULT,
          ...(res?.data ?? {}),
          socialLinks: res?.data?.socialLinks ?? [],
        };
        setData(d);
        setOriginal(JSON.stringify(d));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const set = (key: keyof Omit<FooterData, "socialLinks">) => (val: string) =>
    setData((prev) => ({ ...prev, [key]: val }));

  function updateLink(id: string, key: keyof SocialLink, val: string) {
    setData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((l) =>
        l.id === id ? { ...l, [key]: val } : l,
      ),
    }));
  }

  function removeLink(id: string) {
    setData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((l) => l.id !== id),
    }));
  }

  function addLink() {
    setData((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, newLink()],
    }));
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/footer", {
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

  return (
    <SectionShell
      title="Footer"
      description="Manage copyright text, contact info, tagline and social links."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      <AdminCard label="General">
        <Field label="Copyright Text">
          <TextInput
            value={data.copyright}
            onChange={set("copyright")}
            placeholder="e.g. © 2024 webMistri. All rights reserved."
          />
        </Field>
        <Field label="Tagline">
          <TextInput
            value={data.tagline}
            onChange={set("tagline")}
            placeholder="e.g. Building the web, one pixel at a time."
          />
        </Field>
      </AdminCard>

      <AdminCard label="Contact">
        <Field label="Email">
          <TextInput
            value={data.email}
            onChange={set("email")}
            placeholder="e.g. hello@webmistri.com"
          />
        </Field>
        <Field label="Phone">
          <TextInput
            value={data.phone}
            onChange={set("phone")}
            placeholder="e.g. +91 98765 43210"
          />
        </Field>
      </AdminCard>

      <AdminCard label="Social Links">
        {data.socialLinks.map((link, idx) => (
          <div
            key={link.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr auto",
              gap: 10,
              marginBottom: 12,
              alignItems: "flex-end",
            }}
          >
            <div>
              {idx === 0 && (
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#6b7280",
                    marginBottom: 6,
                  }}
                >
                  Platform
                </label>
              )}
              <TextInput
                value={link.platform}
                onChange={(v) => updateLink(link.id, "platform", v)}
                placeholder="e.g. Twitter"
              />
            </div>
            <div>
              {idx === 0 && (
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#6b7280",
                    marginBottom: 6,
                  }}
                >
                  URL
                </label>
              )}
              <TextInput
                value={link.url}
                onChange={(v) => updateLink(link.id, "url", v)}
                placeholder="https://twitter.com/webmistri"
              />
            </div>
            <button
              onClick={() => removeLink(link.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ef4444",
                padding: "8px 4px",
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button
          onClick={addLink}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            backgroundColor: "transparent",
            border: "1px dashed #e5e2da",
            borderRadius: 10,
            padding: "10px 16px",
            fontSize: 13,
            fontWeight: 600,
            color: "#6b7280",
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#c8f135";
            e.currentTarget.style.color = "#0d0d0d";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#e5e2da";
            e.currentTarget.style.color = "#6b7280";
          }}
        >
          <Plus size={14} /> Add Social Link
        </button>
      </AdminCard>
    </SectionShell>
  );
}
