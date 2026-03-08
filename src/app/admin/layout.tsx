"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Layout,
  Star,
  Briefcase,
  HelpCircle,
  PanelBottom,
  Search,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutGrid },
  { label: "Hero Section", href: "/admin/hero-section", icon: Layout },
  { label: "Feature Section", href: "/admin/feature-section", icon: Star },
  { label: "Projects", href: "/admin/projects", icon: Briefcase },
  { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { label: "Footer", href: "/admin/footer", icon: PanelBottom },
  { label: "SEO Settings", href: "/admin/seo-settings", icon: Search },
];

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        style={{ backgroundColor: "#111111", width: 240 }}
        className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div
            className="w-8 h-8 rounded-md flex-shrink-0"
            style={{ backgroundColor: "#c8f135" }}
          />
          <span
            className="text-white text-lg font-extrabold tracking-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            webMistri
          </span>
          <button
            className="ml-auto text-white/40 hover:text-white md:hidden"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-5 overflow-y-auto">
          <p
            className="text-xs font-semibold uppercase tracking-widest px-3 mb-3"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Navigation
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const active =
                pathname === href || pathname.startsWith(href + "/");
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onClose}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 12px",
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 500,
                      transition: "all 150ms ease",
                      borderLeft: active
                        ? "3px solid #c8f135"
                        : "3px solid transparent",
                      backgroundColor: active
                        ? "rgba(200,241,53,0.1)"
                        : "transparent",
                      color: active ? "#c8f135" : "rgba(255,255,255,0.65)",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor =
                          "rgba(255,255,255,0.05)";
                        e.currentTarget.style.color = "#fff";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                      }
                    }}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="px-6 py-4 border-t border-white/10">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            Admin Panel v1.0
          </p>
        </div>
      </aside>
    </>
  );
}

function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const current =
    NAV_ITEMS.find((n) => pathname.startsWith(n.href))?.label ?? "Admin";
  return (
    <header
      className="fixed top-0 right-0 z-10 flex items-center justify-between px-6"
      style={{
        left: 0,
        height: 60,
        backgroundColor: "#fff",
        borderBottom: "1px solid #e5e2da",
      }}
    >
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-1 rounded hover:bg-gray-100 transition-colors"
          onClick={onMenuClick}
        >
          <Menu size={20} />
        </button>
        <span className="hidden md:block" style={{ width: 240 }} />
        <h1
          className="text-base font-semibold"
          style={{ color: "#0d0d0d", fontFamily: "'Syne', sans-serif" }}
        >
          {current}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium px-4 py-1.5 rounded-full border transition-all hover:shadow-sm"
          style={{ borderColor: "#e5e2da", color: "#0d0d0d" }}
        >
          View Site <ExternalLink size={13} />
        </a>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
          style={{ backgroundColor: "#c8f135", color: "#0d0d0d" }}
        >
          A
        </div>
      </div>
    </header>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes fadeInUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .admin-page-enter { animation: fadeInUp 0.25s ease both; }
      `}</style>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Topbar onMenuClick={() => setSidebarOpen(true)} />
      <main
        className="min-h-screen admin-page-enter"
        style={{ paddingTop: 60, backgroundColor: "#f7f6f2" }}
      >
        <style>{`@media (min-width: 768px) { main { margin-left: 240px !important; } }`}</style>
        <div style={{ padding: 32 }}>{children}</div>
      </main>
    </>
  );
}
