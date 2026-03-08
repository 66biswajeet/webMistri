"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface SectionShellProps {
  title: string;
  description: string;
  dirty: boolean;
  saving: boolean;
  saved: boolean;
  error: string | null;
  onSave: () => void;
  children: React.ReactNode;
}

export function Toast({
  message,
  type,
}: {
  message: string;
  type: "success" | "error";
}) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium"
      style={{
        backgroundColor: type === "success" ? "#e6f9f0" : "#fde8e8",
        color: type === "success" ? "#1e7a4e" : "#c0392b",
        border: `1px solid ${type === "success" ? "#b7f0d3" : "#f5c6c6"}`,
      }}
    >
      {type === "success" ? (
        <CheckCircle size={16} />
      ) : (
        <AlertCircle size={16} />
      )}
      {message}
    </div>
  );
}

export function SaveButton({
  dirty,
  saving,
  saved,
  onClick,
}: {
  dirty: boolean;
  saving: boolean;
  saved: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={!dirty || saving}
      style={{
        backgroundColor: saving
          ? "#e5e2da"
          : saved
            ? "#4ade80"
            : dirty
              ? "#c8f135"
              : "#e5e2da",
        color: dirty && !saving ? "#0d0d0d" : "#9ca3af",
        border: "none",
        borderRadius: 999,
        padding: "10px 24px",
        fontSize: 14,
        fontWeight: 600,
        cursor: dirty && !saving ? "pointer" : "not-allowed",
        transition: "all 0.2s",
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {saving && <Loader2 size={14} className="animate-spin" />}
      {saving ? "Saving…" : saved ? "Saved ✓" : "Save Changes"}
    </button>
  );
}

export default function SectionShell({
  title,
  description,
  dirty,
  saving,
  saved,
  error,
  onSave,
  children,
}: SectionShellProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState<"success" | "error">("success");

  useEffect(() => {
    if (saved) {
      setToastType("success");
      setShowToast(true);
      const t = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(t);
    }
  }, [saved]);

  useEffect(() => {
    if (error) {
      setToastType("error");
      setShowToast(true);
      const t = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(t);
    }
  }, [error]);

  return (
    <div>
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-sm mb-6"
        style={{ color: "#6b7280" }}
      >
        <Link
          href="/admin/dashboard"
          style={{ color: "#6b7280" }}
          className="hover:underline"
        >
          Dashboard
        </Link>
        <span>/</span>
        <span style={{ color: "#0d0d0d" }}>{title}</span>
      </nav>

      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              color: "#0d0d0d",
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              color: "#6b7280",
              marginTop: 4,
              fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {description}
          </p>
        </div>
        <SaveButton
          dirty={dirty}
          saving={saving}
          saved={saved}
          onClick={onSave}
        />
      </div>

      {children}

      {showToast && (
        <Toast
          message={
            toastType === "success"
              ? "Changes saved successfully!"
              : error || "Save failed."
          }
          type={toastType}
        />
      )}
    </div>
  );
}

/* Reusable card wrapper */
export function AdminCard({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        border: "1px solid #e5e2da",
        overflow: "hidden",
        marginBottom: 20,
      }}
    >
      {label && (
        <div
          style={{ padding: "14px 24px", borderBottom: "1px solid #f0ede8" }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              color: "#9ca3af",
            }}
          >
            {label}
          </span>
        </div>
      )}
      <div style={{ padding: 24 }}>{children}</div>
    </div>
  );
}

/* Reusable field components */
export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label
        style={{
          display: "block",
          fontSize: 13,
          fontWeight: 500,
          color: "#374151",
          marginBottom: 6,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputBase: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  fontSize: 14,
  borderRadius: 10,
  border: "1px solid #e5e2da",
  outline: "none",
  fontFamily: "'DM Sans', sans-serif",
  color: "#0d0d0d",
  backgroundColor: "#fff",
  transition: "border-color 0.15s",
};

export function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={inputBase}
      onFocus={(e) => (e.target.style.borderColor = "#c8f135")}
      onBlur={(e) => (e.target.style.borderColor = "#e5e2da")}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{ ...inputBase, resize: "vertical", lineHeight: 1.6 }}
      onFocus={(e) => (e.target.style.borderColor = "#c8f135")}
      onBlur={(e) => (e.target.style.borderColor = "#e5e2da")}
    />
  );
}
