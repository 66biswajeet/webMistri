"use client";

import React, { useEffect, useState } from "react";
import SectionShell, {
  AdminCard,
  Field,
  TextInput,
  TextArea,
} from "@/components/admin/SectionShell";
import { Plus, Trash2, GripVertical } from "lucide-react";

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

function newFaq(): FAQ {
  return { id: crypto.randomUUID(), question: "", answer: "" };
}

export default function FAQsPage() {
  const [items, setItems] = useState<FAQ[]>([]);
  const [original, setOriginal] = useState<string>("[]");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const dirty = JSON.stringify(items) !== original;

  useEffect(() => {
    fetch("/api/faqs")
      .then((r) => r.json())
      .then((res) => {
        const arr: FAQ[] = Array.isArray(res?.data?.items)
          ? res.data.items
          : [newFaq()];
        setItems(arr);
        setOriginal(JSON.stringify(arr));
      })
      .catch(() => {
        setItems([newFaq()]);
      })
      .finally(() => setLoading(false));
  }, []);

  function update(id: string, key: keyof FAQ, val: string) {
    setItems((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [key]: val } : f)),
    );
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((f) => f.id !== id));
  }

  function add() {
    setItems((prev) => [...prev, newFaq()]);
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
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
      title="FAQs"
      description="Add, edit and reorder your frequently asked questions."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      {items.map((faq, idx) => (
        <AdminCard key={faq.id}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <GripVertical
                size={16}
                style={{ color: "#d1d5db", cursor: "grab" }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#9ca3af",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                FAQ {idx + 1}
              </span>
            </div>
            <button
              onClick={() => remove(faq.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ef4444",
                padding: 4,
                borderRadius: 6,
              }}
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <Field label="Question">
            <TextInput
              value={faq.question}
              onChange={(v) => update(faq.id, "question", v)}
              placeholder="e.g. How long does a project take?"
            />
          </Field>
          <Field label="Answer">
            <TextArea
              value={faq.answer}
              onChange={(v) => update(faq.id, "answer", v)}
              placeholder="Your detailed answer…"
              rows={3}
            />
          </Field>
        </AdminCard>
      ))}

      <button
        onClick={add}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          backgroundColor: "#fff",
          border: "2px dashed #e5e2da",
          borderRadius: 16,
          padding: "16px 24px",
          fontSize: 14,
          fontWeight: 600,
          color: "#6b7280",
          cursor: "pointer",
          width: "100%",
          textAlign: "left",
          transition: "border-color 0.2s, color 0.2s",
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
        <Plus size={16} />
        Add FAQ
      </button>
    </SectionShell>
  );
}
