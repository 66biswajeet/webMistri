"use client";

import React, { useEffect, useState } from "react";
import SectionShell, {
  AdminCard,
  Field,
  TextInput,
  TextArea,
} from "@/components/admin/SectionShell";
import { Plus, Trash2, GripVertical, ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  thumbnail: string;
}

function newProject(): Project {
  return {
    id: crypto.randomUUID(),
    title: "",
    description: "",
    techStack: [],
    liveUrl: "",
    githubUrl: "",
    thumbnail: "",
  };
}

function TagInput({
  tags,
  onChange,
}: {
  tags: string[];
  onChange: (t: string[]) => void;
}) {
  const [input, setInput] = useState("");
  function add() {
    const t = input.trim();
    if (t && !tags.includes(t)) onChange([...tags, t]);
    setInput("");
  }
  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder="Add tech (Enter)"
          style={{
            flex: 1,
            padding: "8px 12px",
            fontSize: 13,
            borderRadius: 8,
            border: "1px solid #e5e2da",
            fontFamily: "'DM Sans', sans-serif",
            outline: "none",
          }}
        />
        <button
          onClick={add}
          style={{
            padding: "8px 14px",
            backgroundColor: "#f7f6f2",
            border: "1px solid #e5e2da",
            borderRadius: 8,
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          +
        </button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tags.map((t) => (
          <span
            key={t}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              backgroundColor: "rgba(200,241,53,0.18)",
              borderRadius: 999,
              padding: "3px 10px",
              fontSize: 12,
              fontWeight: 600,
              color: "#0d0d0d",
            }}
          >
            {t}
            <button
              onClick={() => onChange(tags.filter((x) => x !== t))}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
                color: "#6b7280",
                padding: 0,
              }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

function ThumbnailPreview({ src }: { src: string }) {
  const [err, setErr] = useState(false);
  useEffect(() => setErr(false), [src]);
  if (!src) return null;
  return err ? (
    <div
      style={{
        marginTop: 8,
        height: 80,
        backgroundColor: "#f3f4f6",
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        color: "#9ca3af",
      }}
    >
      Image not found
    </div>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      onError={() => setErr(true)}
      style={{
        marginTop: 8,
        width: "100%",
        height: 120,
        objectFit: "cover",
        borderRadius: 8,
        border: "1px solid #e5e2da",
      }}
    />
  );
}

export default function ProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [original, setOriginal] = useState("[]");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const dirty = JSON.stringify(items) !== original;

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((res) => {
        const arr: Project[] = Array.isArray(res?.data?.items)
          ? res.data.items
          : [newProject()];
        setItems(arr);
        setOriginal(JSON.stringify(arr));
      })
      .catch(() => setItems([newProject()]))
      .finally(() => setLoading(false));
  }, []);

  function update(id: string, key: keyof Project, val: string | string[]) {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [key]: val } : p)),
    );
  }
  function remove(id: string) {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }
  function add() {
    setItems((prev) => [...prev, newProject()]);
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/projects", {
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
      title="Projects"
      description="Manage your portfolio projects — title, description, tech stack, links and thumbnail."
      dirty={dirty}
      saving={saving}
      saved={saved}
      error={error}
      onSave={onSave}
    >
      {items.map((proj, idx) => (
        <AdminCard key={proj.id}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <GripVertical size={16} style={{ color: "#d1d5db" }} />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#9ca3af",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Project {idx + 1}
              </span>
            </div>
            <button
              onClick={() => remove(proj.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ef4444",
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            <div style={{ gridColumn: "1 / -1" }}>
              <Field label="Project Title">
                <TextInput
                  value={proj.title}
                  onChange={(v) => update(proj.id, "title", v)}
                  placeholder="e.g. E-Commerce Dashboard"
                />
              </Field>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <Field label="Description">
                <TextArea
                  value={proj.description}
                  onChange={(v) => update(proj.id, "description", v)}
                  placeholder="Brief description of the project…"
                  rows={2}
                />
              </Field>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <Field label="Tech Stack (press Enter to add)">
                <TagInput
                  tags={proj.techStack}
                  onChange={(t) => update(proj.id, "techStack", t)}
                />
              </Field>
            </div>
            <Field label="Live URL">
              <div style={{ position: "relative" }}>
                <TextInput
                  value={proj.liveUrl}
                  onChange={(v) => update(proj.id, "liveUrl", v)}
                  placeholder="https://..."
                />
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </Field>
            <Field label="GitHub URL">
              <TextInput
                value={proj.githubUrl}
                onChange={(v) => update(proj.id, "githubUrl", v)}
                placeholder="https://github.com/..."
              />
            </Field>
            <div style={{ gridColumn: "1 / -1" }}>
              <Field label="Thumbnail URL">
                <TextInput
                  value={proj.thumbnail}
                  onChange={(v) => update(proj.id, "thumbnail", v)}
                  placeholder="https://... or /images/proj.png"
                />
                <ThumbnailPreview src={proj.thumbnail} />
              </Field>
            </div>
          </div>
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
        <Plus size={16} /> Add Project
      </button>
    </SectionShell>
  );
}
