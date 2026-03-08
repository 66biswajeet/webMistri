"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/* ─────────────────────────────────────────────
   Inline SVG icons – no extra dependencies
───────────────────────────────────────────── */
const icons = {
  bold: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
      <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    </svg>
  ),
  italic: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <line x1="19" y1="4" x2="10" y2="4" />
      <line x1="14" y1="20" x2="5" y2="20" />
      <line x1="15" y1="4" x2="9" y2="20" />
    </svg>
  ),
  underline: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <line x1="4" y1="20" x2="20" y2="20" />
    </svg>
  ),
  strike: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M16 4H9a3 3 0 0 0-2.83 4" />
      <path d="M14 12a4 4 0 0 1 0 8H6" />
      <line x1="4" y1="12" x2="20" y2="12" />
    </svg>
  ),
  h2: (
    <svg
      width="16"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <path d="M4 12h8M4 4v16M12 4v16" />
      <path d="M17 10a2 2 0 1 1 4 0c0 1.5-2 2.5-2 4h2" />
      <path d="M19 18v2" />
    </svg>
  ),
  h3: (
    <svg
      width="16"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <path d="M4 12h8M4 4v16M12 4v16" />
      <path d="M17.5 10a2 2 0 1 1 3.5 2 2 2 0 0 1-2 2 2 2 0 0 1 2 2 2 2 0 1 1-3.5 1" />
    </svg>
  ),
  ul: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="9" y1="6" x2="20" y2="6" />
      <line x1="9" y1="12" x2="20" y2="12" />
      <line x1="9" y1="18" x2="20" y2="18" />
      <circle cx="4" cy="6" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  ol: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="10" y1="6" x2="21" y2="6" />
      <line x1="10" y1="12" x2="21" y2="12" />
      <line x1="10" y1="18" x2="21" y2="18" />
      <path d="M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" strokeWidth="2" />
    </svg>
  ),
  quote: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 11l4-4h3L6 11h3v6H3v-6zm11 0l4-4h3l-4 4h3v6h-6v-6z" />
    </svg>
  ),
  link: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  unlink: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" />
      <path d="M5.17 11.75l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" />
      <line x1="8" y1="2" x2="8" y2="5" />
      <line x1="2" y1="8" x2="5" y2="8" />
      <line x1="16" y1="19" x2="16" y2="22" />
      <line x1="19" y1="16" x2="22" y2="16" />
    </svg>
  ),
  alignL: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="15" y2="12" />
      <line x1="3" y1="18" x2="18" y2="18" />
    </svg>
  ),
  alignC: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="6" y1="12" x2="18" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  ),
  hr: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  ),
  para: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M13 4v16M17 4H9.5a4.5 4.5 0 0 0 0 9H13" />
    </svg>
  ),
  undo: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 7v6h6" />
      <path d="M3 13a9 9 0 1 0 2.3-5.4" />
    </svg>
  ),
  redo: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 7v6h-6" />
      <path d="M21 13a9 9 0 1 1-2.3-5.4" />
    </svg>
  ),
  back: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M19 12H5M12 5l-7 7 7 7" />
    </svg>
  ),
  code: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
};

function Sep() {
  return (
    <span
      style={{
        width: 1,
        height: 20,
        background: "#e0dbd4",
        margin: "0 3px",
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
      }}
    />
  );
}

function TB({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      title={title}
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        borderRadius: 7,
        border: "none",
        background: "transparent",
        color: "#555",
        cursor: "pointer",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#ede9e3")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {children}
    </button>
  );
}

export default function EditorClient({
  id,
  serverFeature,
}: {
  id: string;
  serverFeature?: any;
}) {
  const router = useRouter();
  const [feature, setFeature] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [viewMode, setViewMode] = useState<"visual" | "html">("visual");
  const [htmlSource, setHtmlSource] = useState("");
  const editorRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    let mounted = true;

    // If the server already provided the feature, initialize from it immediately
    if (serverFeature) {
      setFeature(serverFeature);
      setTimeout(() => {
        if (editorRef.current) {
          const html = serverFeature.detailHtml || "";
          editorRef.current.innerHTML = html;
          setHtmlSource(html);
          const text = editorRef.current.innerText || "";
          setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
        }
      }, 0);
    }

    // Then fetch latest data to ensure we're up-to-date
    fetch("/api/features")
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        const f = Array.isArray(data)
          ? data.find((x: any) => String(x.id) === String(id))
          : null;
        setFeature(f || null);
        setTimeout(() => {
          if (
            editorRef.current &&
            (!serverFeature || serverFeature.id !== f?.id)
          ) {
            const html = f?.detailHtml || "";
            editorRef.current.innerHTML = html;
            setHtmlSource(html);
            const text = editorRef.current.innerText || "";
            setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
          }
        }, 0);
      })
      .catch(() => setFeature(null))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [id, serverFeature]);

  function fmt(cmd: string, value?: string) {
    document.execCommand(cmd, false, value ?? undefined);
    editorRef.current?.focus();
  }

  function onInput() {
    const text = editorRef.current?.innerText || "";
    setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
  }

  function toggleViewMode() {
    if (viewMode === "visual") {
      // Switch to HTML mode
      const html = editorRef.current?.innerHTML || "";
      setHtmlSource(html);
      setViewMode("html");
    } else {
      // Switch to visual mode
      if (editorRef.current) {
        editorRef.current.innerHTML = htmlSource;
        const text = editorRef.current.innerText || "";
        setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
      }
      setViewMode("visual");
    }
  }

  function onHtmlChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setHtmlSource(e.target.value);
  }

  async function save() {
    if (!feature) return;
    setSaving(true);
    setSaved(false);
    const html =
      viewMode === "visual" ? editorRef.current?.innerHTML || "" : htmlSource;
    try {
      const res = await fetch("/api/features");
      const arr = await res.json();
      const idx = arr.findIndex((x: any) => String(x.id) === String(id));
      if (idx === -1) throw new Error("Feature not found");
      arr[idx].detailHtml = html;
      const post = await fetch("/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(arr),
      });
      if (!post.ok) throw new Error("Server error");
      setSaved(true);
      setTimeout(() => router.push("/admin/feature-section"), 900);
    } catch (e) {
      alert("Save failed: " + String((e as Error).message));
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
          minHeight: "70vh",
          color: "#bbb",
          fontFamily: "sans-serif",
          fontSize: 14,
        }}
      >
        Loading editor…
      </div>
    );
  }

  if (!feature) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "4rem 2rem",
          fontFamily: "sans-serif",
        }}
      >
        <p style={{ fontSize: 18, fontWeight: 600 }}>Feature not found</p>
        <button
          onClick={() => router.push("/admin/feature-section")}
          style={{
            marginTop: 16,
            fontSize: 14,
            color: "#2563eb",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          ← Back to Feature Cards
        </button>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap');

        .edb-root { min-height:100vh; background:#f7f4f0; font-family:'DM Sans',sans-serif; padding-bottom:4rem; }

        /* sticky nav */
        .edb-nav {
          position:sticky; top:0; z-index:50;
          background:rgba(247,244,240,0.90);
          backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);
          border-bottom:1px solid #e8e4df;
          display:flex; align-items:center; justify-content:space-between;
          padding:0 1.5rem; height:56px; gap:1rem;
        }
        .edb-nav-left { display:flex; align-items:center; gap:0.75rem; min-width:0; }
        .edb-back-btn {
          display:inline-flex; align-items:center; justify-content:center;
          width:32px; height:32px; border-radius:8px;
          border:1.5px solid #ddd8d0; background:#fff; color:#555;
          cursor:pointer; flex-shrink:0; transition:all .15s;
        }
        .edb-back-btn:hover { border-color:#1a1a1a; color:#1a1a1a; }
        .edb-nav-label { font-size:0.65rem; font-weight:600; text-transform:uppercase; letter-spacing:0.1em; color:#bbb; }
        .edb-nav-title { font-size:0.875rem; font-weight:700; color:#222; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:300px; }
        .edb-nav-right { display:flex; align-items:center; gap:0.6rem; flex-shrink:0; }
        .edb-wc { font-size:0.72rem; color:#bbb; font-weight:500; white-space:nowrap; }

        .edb-btn-cancel {
          font-family:'DM Sans',sans-serif; font-size:0.8rem; font-weight:600;
          padding:0.4rem 0.9rem; border-radius:8px;
          border:1.5px solid #ddd8d0; background:#fff; color:#555;
          cursor:pointer; transition:all .15s;
        }
        .edb-btn-cancel:hover { border-color:#888; color:#1a1a1a; }
        .edb-btn-save {
          font-family:'DM Sans',sans-serif; font-size:0.8rem; font-weight:700;
          padding:0.4rem 1.1rem; border-radius:8px; border:none;
          background:#1a1a1a; color:#fff; cursor:pointer; transition:all .15s;
        }
        .edb-btn-save:hover:not(:disabled) { background:#333; transform:translateY(-1px); }
        .edb-btn-save:disabled { opacity:.5; cursor:not-allowed; }
        .edb-btn-save.done { background:#1e7a4e; }

        /* toolbar */
        .edb-toolbar-wrap { display:flex; justify-content:center; padding:1rem 1rem 0.5rem; }
        .edb-toolbar {
          display:inline-flex; flex-wrap:wrap; align-items:center; gap:2px;
          background:#fff; border:1px solid #e8e4df; border-radius:14px;
          padding:6px 8px;
          box-shadow:0 2px 12px rgba(0,0,0,0.06);
          max-width:740px; width:100%;
        }

        /* canvas */
        .edb-canvas-wrap { display:flex; justify-content:center; padding:0.5rem 1rem 0; }
        .edb-canvas {
          width:100%; max-width:740px; background:#fff;
          border:1px solid #e8e4df; border-radius:20px; overflow:hidden;
          box-shadow:0 8px 40px rgba(0,0,0,0.07);
        }

        /* feature banner */
        .edb-banner {
          display:flex; align-items:center; gap:1rem;
          background:#faf8f5; border-bottom:1px solid #f0ede8;
          padding:1.25rem 2rem;
        }
        .edb-banner-thumb {
          width:52px; height:42px; border-radius:9px; overflow:hidden;
          border:1px solid #ede9e3; flex-shrink:0;
        }
        .edb-banner-thumb img { width:100%; height:100%; object-fit:cover; }
        .edb-banner-tag { font-size:0.62rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:#ccc; margin-bottom:2px; }
        .edb-banner-title { font-size:0.95rem; font-weight:700; color:#111; }
        .edb-banner-desc { font-size:0.78rem; color:#aaa; margin-top:2px; }

        /* editable area */
        .edb-editor {
          padding:2.25rem 2.5rem 3rem; min-height:460px;
          outline:none; font-family:'DM Sans',sans-serif;
          font-size:1rem; line-height:1.85; color:#1a1a1a; caret-color:#1a1a1a;
        }
        .edb-editor:empty::before {
          content:"Start writing your blog content here…";
          color:#c8c1b8; pointer-events:none; font-style:italic;
        }
        .edb-html-editor {
          padding:2.25rem 2.5rem 3rem; min-height:460px;
          width:100%; border:none; outline:none;
          font-family:'Consolas','Monaco','Courier New',monospace;
          font-size:0.85rem; line-height:1.6; color:#1a1a1a;
          background:#fafafa; resize:vertical;
        }
        .edb-editor h2 {
          font-family:'DM Serif Display',serif; font-size:1.65rem; font-weight:400;
          line-height:1.25; margin:1.6rem 0 0.5rem; color:#111; letter-spacing:-0.02em;
        }
        .edb-editor h3 {
          font-size:1.15rem; font-weight:700; line-height:1.3; margin:1.3rem 0 0.4rem; color:#111;
        }
        .edb-editor p { margin:0 0 0.6rem; }
        .edb-editor strong { font-weight:700; }
        .edb-editor em { font-style:italic; }
        .edb-editor u { text-decoration:underline; }
        .edb-editor s { text-decoration:line-through; color:#999; }
        .edb-editor a { color:#2563eb; text-decoration:underline; text-underline-offset:2px; }
        .edb-editor ul, .edb-editor ol { padding-left:1.5rem; margin:0.5rem 0 0.9rem; }
        .edb-editor li { margin:0.25rem 0; }
        .edb-editor blockquote {
          border-left:3px solid #1a1a1a; margin:1.2rem 0; padding:0.6rem 1.25rem;
          background:#faf8f5; color:#555; font-style:italic; border-radius:0 8px 8px 0;
        }
        .edb-editor hr { border:none; border-top:1.5px solid #eae6e1; margin:1.6rem 0; }

        /* footer */
        .edb-footer { display:flex; justify-content:center; padding:1rem 1rem 0; }
        .edb-footer-inner {
          width:100%; max-width:740px; display:flex;
          align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;
        }
        .edb-footer-tip { font-size:0.73rem; color:#c0b9b0; }
        .edb-footer-actions { display:flex; gap:0.5rem; }
      `}</style>

      <div className="edb-root">
        {/* ── Sticky nav ── */}
        <nav className="edb-nav">
          <div className="edb-nav-left">
            <button
              className="edb-back-btn"
              onClick={() => router.push("/admin/feature-section")}
              title="Back"
            >
              {icons.back}
            </button>
            <div>
              <div className="edb-nav-label">Editing content</div>
              <div className="edb-nav-title">{feature.title}</div>
            </div>
          </div>
          <div className="edb-nav-right">
            <span className="edb-wc">
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </span>
            <button
              className="edb-btn-cancel"
              onClick={() => router.push("/admin/feature-section")}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              className={`edb-btn-save${saved ? " done" : ""}`}
              onClick={save}
              disabled={saving}
            >
              {saving ? "Saving…" : saved ? "✓ Published" : "Save & Publish"}
            </button>
          </div>
        </nav>

        {/* ── Toolbar ── */}
        <div className="edb-toolbar-wrap">
          <div className="edb-toolbar">
            <TB title="Bold (Ctrl+B)" onClick={() => fmt("bold")}>
              {icons.bold}
            </TB>
            <TB title="Italic (Ctrl+I)" onClick={() => fmt("italic")}>
              {icons.italic}
            </TB>
            <TB title="Underline (Ctrl+U)" onClick={() => fmt("underline")}>
              {icons.underline}
            </TB>
            <TB title="Strikethrough" onClick={() => fmt("strikeThrough")}>
              {icons.strike}
            </TB>
            <Sep />
            <TB title="Heading 2" onClick={() => fmt("formatBlock", "h2")}>
              {icons.h2}
            </TB>
            <TB title="Heading 3" onClick={() => fmt("formatBlock", "h3")}>
              {icons.h3}
            </TB>
            <TB title="Paragraph" onClick={() => fmt("formatBlock", "p")}>
              {icons.para}
            </TB>
            <Sep />
            <TB title="Bullet list" onClick={() => fmt("insertUnorderedList")}>
              {icons.ul}
            </TB>
            <TB title="Numbered list" onClick={() => fmt("insertOrderedList")}>
              {icons.ol}
            </TB>
            <Sep />
            <TB
              title="Block quote"
              onClick={() => fmt("formatBlock", "blockquote")}
            >
              {icons.quote}
            </TB>
            <TB title="Divider" onClick={() => fmt("insertHorizontalRule")}>
              {icons.hr}
            </TB>
            <Sep />
            <TB
              title="Insert link"
              onClick={() => {
                const u = prompt("Link URL:", "https://");
                if (u) fmt("createLink", u);
              }}
            >
              {icons.link}
            </TB>
            <TB title="Remove link" onClick={() => fmt("unlink")}>
              {icons.unlink}
            </TB>
            <Sep />
            <TB title="Align left" onClick={() => fmt("justifyLeft")}>
              {icons.alignL}
            </TB>
            <TB title="Align centre" onClick={() => fmt("justifyCenter")}>
              {icons.alignC}
            </TB>
            <Sep />
            <TB title="Undo" onClick={() => fmt("undo")}>
              {icons.undo}
            </TB>
            <TB title="Redo" onClick={() => fmt("redo")}>
              {icons.redo}
            </TB>
            <Sep />
            <TB
              title={viewMode === "visual" ? "View HTML" : "View Visual"}
              onClick={toggleViewMode}
            >
              {icons.code}
            </TB>
          </div>
        </div>

        {/* ── Canvas ── */}
        <div className="edb-canvas-wrap">
          <div className="edb-canvas">
            {/* Feature banner */}
            <div className="edb-banner">
              {feature.imageSrc && (
                <div className="edb-banner-thumb">
                  <img src={feature.imageSrc} alt={feature.imageAlt || ""} />
                </div>
              )}
              <div>
                <div className="edb-banner-tag">Feature</div>
                <div className="edb-banner-title">{feature.title}</div>
                {feature.description && (
                  <div className="edb-banner-desc">{feature.description}</div>
                )}
              </div>
            </div>

            {/* Editable body */}
            {viewMode === "visual" ? (
              <div
                className="edb-editor"
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={onInput}
              />
            ) : (
              <textarea
                className="edb-html-editor"
                ref={textareaRef}
                value={htmlSource}
                onChange={onHtmlChange}
                placeholder="<h2>Your HTML here...</h2>"
                spellCheck={false}
              />
            )}
          </div>
        </div>

        {/* ── Bottom action bar ── */}
        <div className="edb-footer">
          <div className="edb-footer-inner">
            <p className="edb-footer-tip">
              Tip: Select text, then use toolbar buttons or keyboard shortcuts
              (Ctrl+B, Ctrl+I). Toggle HTML view with the {"</>"} button.
            </p>
            <div className="edb-footer-actions">
              <button
                className="edb-btn-cancel"
                onClick={() => router.push("/admin/feature-section")}
                disabled={saving}
              >
                Discard
              </button>
              <button
                className={`edb-btn-save${saved ? " done" : ""}`}
                onClick={save}
                disabled={saving}
              >
                {saving ? "Saving…" : saved ? "✓ Published" : "Save & Publish"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
