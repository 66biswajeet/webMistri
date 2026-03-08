"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionShell, {
  AdminCard,
  Field,
  TextInput,
  TextArea,
} from "@/components/admin/SectionShell";

interface HeroData {
  headlineLine1: string;
  headlineLine2: string;
  highlightedWord: string;
  avatarSubtitle: string;
  rightHeading: string;
  rightDescription: string;
  ctaLabel: string;
}

const DEFAULT: HeroData = {
  headlineLine1: "",
  headlineLine2: "",
  highlightedWord: "",
  avatarSubtitle: "",
  rightHeading: "",
  rightDescription: "",
  ctaLabel: "",
};

export default function HeroSectionPage() {
  const [data, setData] = useState<HeroData>(DEFAULT);
  const [original, setOriginal] = useState<HeroData>(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const dirty = JSON.stringify(data) !== JSON.stringify(original);

  useEffect(() => {
    fetch("/api/hero-section")
      .then((r) => r.json())
      .then((res) => {
        const d = res?.data ?? {};
        const merged = { ...DEFAULT, ...d };
        setData(merged);
        setOriginal(merged);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const set = (key: keyof HeroData) => (val: string) => {
    setData((prev) => ({ ...prev, [key]: val }));
  };

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/hero-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Save failed");
      setOriginal(data);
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
      title="Hero Section"
      description="Edit the main hero banner — headline, highlight, CTA and right column."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      <AdminCard label="Headline">
        <Field label="Headline Line 1">
          <TextInput
            value={data.headlineLine1}
            onChange={set("headlineLine1")}
            placeholder="e.g. We Build"
          />
        </Field>
        <Field label="Headline Line 2">
          <TextInput
            value={data.headlineLine2}
            onChange={set("headlineLine2")}
            placeholder="e.g. Digital Products"
          />
        </Field>
        <Field label="Highlighted Word (shown in lime)">
          <TextInput
            value={data.highlightedWord}
            onChange={set("highlightedWord")}
            placeholder="e.g. Digital"
          />
        </Field>
      </AdminCard>

      <AdminCard label="Left Column">
        <Field label="Avatar Subtitle / Tagline">
          <TextInput
            value={data.avatarSubtitle}
            onChange={set("avatarSubtitle")}
            placeholder="e.g. 50+ happy clients"
          />
        </Field>
        <Field label="CTA Button Label">
          <TextInput
            value={data.ctaLabel}
            onChange={set("ctaLabel")}
            placeholder="e.g. See Our Work"
          />
        </Field>
      </AdminCard>

      <AdminCard label="Right Column">
        <Field label="Right Column Heading">
          <TextInput
            value={data.rightHeading}
            onChange={set("rightHeading")}
            placeholder="e.g. Crafting Experiences"
          />
        </Field>
        <Field label="Right Column Description">
          <TextArea
            value={data.rightDescription}
            onChange={set("rightDescription")}
            placeholder="A short description for the right side of the hero…"
            rows={4}
          />
        </Field>
      </AdminCard>

      {/* Live preview strip */}
      <div
        style={{
          backgroundColor: "#0d0d0d",
          borderRadius: 16,
          padding: "28px 32px",
          marginTop: 8,
        }}
      >
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            marginBottom: 12,
          }}
        >
          Preview
        </p>
        <p
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 22,
            fontWeight: 800,
            color: "#fff",
          }}
        >
          {data.headlineLine1 || "—"}{" "}
          <span style={{ color: "#c8f135" }}>{data.highlightedWord || ""}</span>
          {data.headlineLine2 ? " " + data.headlineLine2 : ""}
        </p>
        <p
          style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 8 }}
        >
          {data.avatarSubtitle || ""}
        </p>
        {data.ctaLabel && (
          <div
            style={{
              display: "inline-block",
              marginTop: 12,
              backgroundColor: "#c8f135",
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 13,
              fontWeight: 700,
              color: "#0d0d0d",
            }}
          >
            {data.ctaLabel}
          </div>
        )}
      </div>
    </SectionShell>
  );
}
