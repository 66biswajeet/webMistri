"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Layout,
  Star,
  Briefcase,
  HelpCircle,
  PanelBottom,
  Search,
  TrendingUp,
  Loader2,
} from "lucide-react";

const SECTIONS = [
  { label: "Hero Section", href: "/admin/hero-section", icon: Layout },
  { label: "Feature Section", href: "/admin/feature-section", icon: Star },
  { label: "Projects", href: "/admin/projects", icon: Briefcase },
  { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { label: "Footer", href: "/admin/footer", icon: PanelBottom },
  { label: "SEO Settings", href: "/admin/seo-settings", icon: Search },
];

interface Stats {
  projects: number;
  faqs: number;
  features: number;
  lastUpdated: string | null;
}

function StatCard({
  label,
  value,
  loading,
}: {
  label: string;
  value: string | number;
  loading: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        border: "1px solid #e5e2da",
        padding: "24px 24px 24px 28px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        borderLeft: "4px solid #c8f135",
      }}
    >
      {loading ? (
        <Loader2
          size={20}
          className="animate-spin"
          style={{ color: "#c8f135" }}
        />
      ) : (
        <p
          style={{
            fontSize: 36,
            fontWeight: 800,
            fontFamily: "'Syne', sans-serif",
            color: "#0d0d0d",
            lineHeight: 1,
          }}
        >
          {value}
        </p>
      )}
      <p
        style={{
          fontSize: 13,
          color: "#6b7280",
          marginTop: 8,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {label}
      </p>
    </div>
  );
}

function QuickLink({
  label,
  href,
  icon: Icon,
}: {
  label: string;
  href: string;
  icon: React.ElementType;
}) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        borderRadius: 16,
        border: "1px solid #e5e2da",
        padding: "20px 24px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#c8f135";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#e5e2da";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            backgroundColor: "rgba(200,241,53,0.15)",
            borderRadius: 10,
            padding: 10,
          }}
        >
          <Icon size={18} style={{ color: "#0d0d0d" }} />
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#0d0d0d",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {label}
        </span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>
        Edit →
      </span>
    </Link>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    projects: 0,
    faqs: 0,
    features: 0,
    lastUpdated: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [proj, faqs, feat] = await Promise.all([
          fetch("/api/projects")
            .then((r) => r.json())
            .catch(() => ({})),
          fetch("/api/faqs")
            .then((r) => r.json())
            .catch(() => ({})),
          fetch("/api/features")
            .then((r) => r.json())
            .catch(() => []),
        ]);
        setStats({
          projects: Array.isArray(proj?.data?.items)
            ? proj.data.items.length
            : 0,
          faqs: Array.isArray(faqs?.data?.items) ? faqs.data.items.length : 0,
          features: Array.isArray(feat)
            ? feat.length
            : Array.isArray(feat?.data?.items)
              ? feat.data.items.length
              : 0,
          lastUpdated: proj?.updatedAt
            ? new Date(proj.updatedAt).toLocaleDateString()
            : null,
        });
      } catch {
        // leave zeros
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div>
      {/* Welcome Banner */}
      <div
        style={{
          backgroundColor: "#0d0d0d",
          borderRadius: 20,
          padding: "32px 36px",
          marginBottom: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              color: "#fff",
              marginBottom: 6,
            }}
          >
            Welcome back 👋
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Manage your webMistri site content from here.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "rgba(200,241,53,0.12)",
            borderRadius: 12,
            padding: "12px 20px",
          }}
        >
          <TrendingUp size={18} style={{ color: "#c8f135" }} />
          <span style={{ color: "#c8f135", fontSize: 13, fontWeight: 600 }}>
            CMS Active
          </span>
        </div>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 36,
        }}
      >
        <StatCard
          label="Total Projects"
          value={stats.projects}
          loading={loading}
        />
        <StatCard label="Total FAQs" value={stats.faqs} loading={loading} />
        <StatCard
          label="Features Listed"
          value={stats.features}
          loading={loading}
        />
        <StatCard
          label="Last Updated"
          value={stats.lastUpdated ?? "—"}
          loading={loading}
        />
      </div>

      {/* Quick Links */}
      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 18,
          fontWeight: 700,
          color: "#0d0d0d",
          marginBottom: 16,
        }}
      >
        Section Editors
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 14,
        }}
      >
        {SECTIONS.map((s) => (
          <QuickLink key={s.href} label={s.label} href={s.href} icon={s.icon} />
        ))}
      </div>
    </div>
  );
}
