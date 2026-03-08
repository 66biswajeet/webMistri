"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditorClient({
  id,
  serverFeature,
}: {
  id: string;
  serverFeature?: any;
}) {
  const router = useRouter();
  const [feature, setFeature] = useState<any | null>(serverFeature || null);
  const [loading, setLoading] = useState(serverFeature ? false : true);
  const [saving, setSaving] = useState(false);
  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (serverFeature) {
      setFeature(serverFeature);
      setTimeout(() => {
        if (editorRef.current)
          editorRef.current.innerHTML = serverFeature.detailHtml || "";
      }, 0);
      return;
    }

    let mounted = true;
    fetch("/api/features")
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        const f = Array.isArray(data)
          ? data.find((x: any) => String(x.id) === String(id))
          : null;
        setFeature(f || null);
        setTimeout(() => {
          if (editorRef.current)
            editorRef.current.innerHTML = f?.detailHtml || "";
        }, 0);
      })
      .catch(() => setFeature(null))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id, serverFeature]);

  function format(cmd: string, value?: string) {
    document.execCommand(cmd, false, value || undefined);
    // ensure the state is visible (no controlled value here)
  }

  async function save() {
    if (!feature) return;
    setSaving(true);
    const html = editorRef.current?.innerHTML || "";
    try {
      // get latest features then update single item
      const res = await fetch("/api/features");
      const arr = await res.json();
      const idx = arr.findIndex((x: any) => String(x.id) === String(id));
      if (idx === -1) throw new Error("feature not found");
      arr[idx].detailHtml = html;
      const post = await fetch("/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(arr),
      });
      if (!post.ok) throw new Error("save failed");
      router.push("/admin/feature-section");
    } catch (e) {
      alert("Save failed: " + String((e as Error).message || ""));
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-8">Loading…</div>;
  }

  if (!feature) {
    return (
      <div className="p-8">
        <h2 className="text-xl font-semibold">Feature not found</h2>
        <p className="text-gray-600 mt-2">No feature with this id exists.</p>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">
              Edit Content — {feature.title}
            </h1>
            <p className="text-sm text-gray-600">
              Write rich content for the feature card detail page.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 rounded bg-gray-100 border"
              onClick={() => router.push("/admin/feature-section")}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              className="px-4 py-1 rounded bg-black text-white"
              onClick={save}
              disabled={saving}
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>

        <div className="mb-3 flex gap-2">
          <button
            className="px-2 py-1 border rounded"
            onClick={() => format("bold")}
          >
            Bold
          </button>
          <button
            className="px-2 py-1 border rounded"
            onClick={() => format("italic")}
          >
            Italic
          </button>
          <button
            className="px-2 py-1 border rounded"
            onClick={() => format("insertUnorderedList")}
          >
            • List
          </button>
          <button
            className="px-2 py-1 border rounded"
            onClick={() => format("formatBlock", "h2")}
          >
            H2
          </button>
          <button
            className="px-2 py-1 border rounded"
            onClick={() => {
              const url = prompt("Insert link URL (https://...)", "https://");
              if (url) format("createLink", url);
            }}
          >
            Link
          </button>
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="border rounded p-4 bg-white prose"
          style={{ outline: "none", minHeight: 300 }}
        />
      </div>
    </div>
  );
}
