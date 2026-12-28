"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  FileText,
  FolderPlus,
  HeartHandshake,
  Images,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  Search,
  UploadCloud,
  Users,
  X,
} from "lucide-react";
import {
  albumsData,
  galleryImagesData,
  postsData,
  sampleDonationsData,
  type Album,
  type DonationRecord,
  type Post,
  type PostCategory,
} from "@/lib/mock-data";
import { siteConfig } from "@/lib/site-config";

type AdminTab = "overview" | "posts" | "gallery" | "donations";

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function AdminPreviewPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // CMS Posts State
  const [posts, setPosts] = useState<Post[]>(postsData);
  const [postDrawerOpen, setPostDrawerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [postForm, setPostForm] = useState<{
    title: string;
    category: PostCategory;
    author: string;
    excerpt: string;
    contentText: string;
    status: "published" | "draft";
  }>({
    title: "",
    category: "Home Life",
    author: "T. Ramesh, President",
    excerpt: "",
    contentText: "",
    status: "draft",
  });

  // Gallery Manager State
  const [albums, setAlbums] = useState<Album[]>(albumsData);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(
    albumsData[0].id
  );
  const [albumModalOpen, setAlbumModalOpen] = useState(false);
  const [newAlbumForm, setNewAlbumForm] = useState({
    title: "",
    year: "2025-26",
    eventType: "Outreach Drive",
    description: "",
  });
  const [uploadedPreviews, setUploadedPreviews] = useState<
    Array<{ id: string; src: string; name: string; albumId: string }>
  >(() =>
    galleryImagesData.slice(0, 6).map((img) => ({
      id: img.id,
      src: img.src,
      name: img.caption,
      albumId: img.albumId,
    }))
  );
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Donations Log State
  const [donations] = useState<DonationRecord[]>(sampleDonationsData);
  const [donationQuery, setDonationQuery] = useState("");
  const [donationStatusFilter, setDonationStatusFilter] = useState<
    "All" | DonationRecord["status"]
  >("All");

  // Toggle Post Published / Draft
  const togglePostStatus = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "published" ? "draft" : "published" }
          : p
      )
    );
  };

  const openCreatePost = () => {
    setEditingPost(null);
    setPostForm({
      title: "",
      category: "Home Life",
      author: "T. Ramesh, President",
      excerpt: "",
      contentText: "",
      status: "draft",
    });
    setPostDrawerOpen(true);
  };

  const openEditPost = (post: Post) => {
    setEditingPost(post);
    setPostForm({
      title: post.title,
      category: post.category,
      author: post.author,
      excerpt: post.excerpt,
      contentText: post.content.join("\n\n"),
      status: post.status,
    });
    setPostDrawerOpen(true);
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    const paragraphs = postForm.contentText
      .split("\n\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingPost) {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === editingPost.id
            ? {
                ...p,
                title: postForm.title,
                category: postForm.category,
                author: postForm.author,
                excerpt: postForm.excerpt,
                content: paragraphs.length ? paragraphs : [postForm.excerpt],
                status: postForm.status,
              }
            : p
        )
      );
    } else {
      const slug = postForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const newPost: Post = {
        id: `post-${Date.now()}`,
        slug: slug || `update-${Date.now()}`,
        title: postForm.title,
        excerpt: postForm.excerpt,
        content: paragraphs.length ? paragraphs : [postForm.excerpt],
        category: postForm.category,
        publishedAt: new Date().toISOString().slice(0, 10),
        readTime: "3 min read",
        author: postForm.author,
        coverImage: "/images/hero-home.jpg",
        coverAlt: postForm.title,
        status: postForm.status,
      };
      setPosts((prev) => [newPost, ...prev]);
    }
    setPostDrawerOpen(false);
  };

  // Gallery upload handler (UI preview)
  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const nextItems = Array.from(files).map((file, idx) => ({
      id: `upload-${Date.now()}-${idx}`,
      src: URL.createObjectURL(file),
      name: file.name,
      albumId: selectedAlbumId,
    }));
    setUploadedPreviews((prev) => [...nextItems, ...prev]);
  };

  const handleCreateAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Album = {
      id: `alb-${Date.now()}`,
      title: newAlbumForm.title,
      year: newAlbumForm.year,
      eventType: newAlbumForm.eventType,
      description: newAlbumForm.description,
      coverImage: "/images/program-outreach.jpg",
      photoCount: 0,
    };
    setAlbums((prev) => [created, ...prev]);
    setSelectedAlbumId(created.id);
    setNewAlbumForm({
      title: "",
      year: "2025-26",
      eventType: "Outreach Drive",
      description: "",
    });
    setAlbumModalOpen(false);
  };

  // Filtered donations + CSV export
  const filteredDonations = donations.filter((d) => {
    const matchesStatus =
      donationStatusFilter === "All" || d.status === donationStatusFilter;
    const q = donationQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.donorName.toLowerCase().includes(q) ||
      d.receiptNo.toLowerCase().includes(q) ||
      d.email.toLowerCase().includes(q) ||
      (d.pan && d.pan.toLowerCase().includes(q));
    return matchesStatus && matchesQuery;
  });

  const exportDonationsCsv = () => {
    const headers = [
      "Receipt No",
      "Date",
      "Donor Name",
      "Email",
      "Mobile",
      "PAN",
      "Support Option",
      "Quantity",
      "Amount (INR)",
      "Method",
      "Status",
    ];
    const rows = filteredDonations.map((d) => [
      d.receiptNo,
      d.createdAt,
      d.donorName,
      d.email,
      d.mobile,
      d.pan ?? "",
      d.supportOption,
      String(d.quantity),
      String(d.amount),
      d.method,
      d.status,
    ]);
    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mathrubhoomi-donations-preview.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const totalDonationSum = donations.reduce((acc, d) => acc + d.amount, 0);
  const publishedCount = posts.filter((p) => p.status === "published").length;

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "overview", label: "Overview KPIs", icon: LayoutDashboard },
    { id: "posts", label: "Blogs & Updates", icon: FileText },
    { id: "gallery", label: "Gallery Manager", icon: Images },
    { id: "donations", label: "Donations Log", icon: HeartHandshake },
  ];

  return (
    <div className="min-h-screen flex bg-[#FAF9F6] text-zinc-900">
      {/* Collapsible Sidebar */}
      <aside
        className={`sticky top-0 h-screen flex flex-col justify-between border-r border-stone-200 bg-[#F3F1EC] transition-all duration-200 ${
          sidebarCollapsed ? "w-[74px]" : "w-64"
        }`}
      >
        <div>
          <div className="flex h-16 items-center justify-between border-b border-stone-200 px-3.5">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-stone-200 bg-white">
                  <Image
                    src={siteConfig.organization.logoPath}
                    alt={siteConfig.organization.shortName}
                    fill
                    sizes="32px"
                    className="object-contain"
                  />
                </div>
                <div className="truncate">
                  <p className="font-serif text-sm font-semibold text-zinc-900 leading-tight">
                    Mathrubhoomi
                  </p>
                  <p className="text-[10px] font-medium text-zinc-500">
                    Admin Preview
                  </p>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={
                sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
              }
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-300 bg-white text-zinc-700 hover:bg-stone-100"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="p-2.5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#143D2B] text-[#FAF9F6]"
                      : "text-zinc-700 hover:bg-stone-200/70 hover:text-zinc-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-stone-200 p-2.5">
          <Link
            href="/"
            title="Back to Public Website"
            className="flex items-center gap-2.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#143D2B] hover:text-[#143D2B]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            {!sidebarCollapsed && <span>Public Website</span>}
          </Link>
        </div>
      </aside>

      {/* Main Dashboard Area */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-stone-200 bg-[#FAF9F6]/95 px-5 backdrop-blur-sm sm:px-8">
          <div>
            <h1 className="font-serif text-lg font-semibold text-zinc-900 sm:text-xl">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
            Phase 1 UI Shell · Mock Data
          </span>
        </header>

        <div className="mx-auto max-w-6xl p-5 sm:p-8">
          {/* 1. OVERVIEW KPIs */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Sample Donations Logged",
                    value: formatINR(totalDonationSum),
                    note: `${donations.length} mock transactions`,
                    icon: HeartHandshake,
                  },
                  {
                    label: "Published Stories",
                    value: `${publishedCount} / ${posts.length}`,
                    note: "Toggle live in Blogs CMS",
                    icon: FileText,
                  },
                  {
                    label: "Gallery Albums",
                    value: String(albums.length),
                    note: `${uploadedPreviews.length} preview assets`,
                    icon: Images,
                  },
                  {
                    label: "Singasandra Residents",
                    value: "20 Boys",
                    note: "Ages 6–14 · Active care",
                    icon: Users,
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-stone-200 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-500">
                          {kpi.label}
                        </span>
                        <Icon className="h-4 w-4 text-[#143D2B]" />
                      </div>
                      <p className="mt-2 font-serif text-2xl font-semibold text-zinc-900">
                        {kpi.value}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">{kpi.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-stone-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-zinc-900">
                      Recent Donations
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("donations")}
                      className="text-xs font-semibold text-[#143D2B] hover:underline"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-stone-100">
                    {donations.slice(0, 4).map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between py-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-zinc-900">
                            {d.donorName}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {d.supportOption} · {d.method}
                          </p>
                        </div>
                        <span className="font-serif font-semibold text-[#143D2B]">
                          {formatINR(d.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-[#F3F1EC] p-6 space-y-3">
                  <h2 className="font-serif text-lg font-semibold text-zinc-900">
                    Phase 2 Backend Connection Map
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    All data currently displayed in this Admin Shell reads from{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-mono">
                      /lib/mock-data.ts
                    </code>{" "}
                    with types matching planned Supabase tables:
                  </p>
                  <ul className="space-y-2 text-xs text-zinc-700 pt-1">
                    <li>
                      • <strong>posts</strong> — Blog CMS with publish/draft
                      states &amp; cover storage
                    </li>
                    <li>
                      • <strong>albums &amp; gallery_images</strong> — Folder
                      uploads to Supabase Storage buckets
                    </li>
                    <li>
                      • <strong>donations</strong> — PhonePe PG webhooks, 80G
                      receipt PDFs &amp; CSV exports
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 2. BLOGS & UPDATES CMS */}
          {activeTab === "posts" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-zinc-600">
                  Toggle Published / Draft visibility or open the editor drawer
                  to create and modify stories.
                </p>
                <button
                  type="button"
                  onClick={openCreatePost}
                  className="inline-flex items-center gap-2 rounded-full bg-[#143D2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F2E20]"
                >
                  <Plus className="h-4 w-4" />
                  <span>New Update</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
                <div className="divide-y divide-stone-200">
                  {posts.map((post) => {
                    const isPublished = post.status === "published";
                    return (
                      <div
                        key={post.id}
                        className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-stone-200 bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-semibold text-[#143D2B]">
                              {post.category}
                            </span>
                            <span className="text-xs text-zinc-500">
                              {post.publishedAt} · {post.author}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg font-semibold text-zinc-900 truncate">
                            {post.title}
                          </h3>
                          <p className="text-xs text-zinc-600 line-clamp-1">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          {/* Published / Draft Toggle Switch */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isPublished}
                            onClick={() => togglePostStatus(post.id)}
                            className="inline-flex items-center gap-2 text-xs font-semibold"
                          >
                            <span
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                isPublished ? "bg-[#143D2B]" : "bg-stone-300"
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                  isPublished
                                    ? "translate-x-6"
                                    : "translate-x-1"
                                }`}
                              />
                            </span>
                            <span
                              className={
                                isPublished
                                  ? "text-[#143D2B]"
                                  : "text-zinc-500"
                              }
                            >
                              {isPublished ? "Published" : "Draft"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditPost(post)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-[#143D2B] hover:text-[#143D2B]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. GALLERY FOLDER MANAGER */}
          {activeTab === "gallery" && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-zinc-600">
                  Organize year/event albums and drag-and-drop multiple photos
                  into the selected folder.
                </p>
                <button
                  type="button"
                  onClick={() => setAlbumModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#143D2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F2E20]"
                >
                  <FolderPlus className="h-4 w-4" />
                  <span>New Album Folder</span>
                </button>
              </div>

              {/* Album Selector Pills */}
              <div className="flex flex-wrap gap-2.5">
                {albums.map((alb) => {
                  const selected = alb.id === selectedAlbumId;
                  return (
                    <button
                      key={alb.id}
                      type="button"
                      onClick={() => setSelectedAlbumId(alb.id)}
                      className={`rounded-xl border px-4 py-2 text-left text-xs transition-colors ${
                        selected
                          ? "border-[#143D2B] bg-[#143D2B] text-white"
                          : "border-stone-200 bg-white text-zinc-700 hover:border-stone-300"
                      }`}
                    >
                      <span className="block font-semibold">{alb.title}</span>
                      <span
                        className={`text-[10px] ${
                          selected ? "text-stone-200" : "text-zinc-500"
                        }`}
                      >
                        FY {alb.year} · {alb.eventType}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Drag-and-Drop Multi-Upload Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFilesSelected(e.dataTransfer.files);
                }}
                className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
                  isDragging
                    ? "border-[#143D2B] bg-[#143D2B]/5"
                    : "border-stone-300 bg-white"
                }`}
              >
                <UploadCloud className="mx-auto h-9 w-9 text-[#143D2B]" />
                <p className="mt-3 font-serif text-lg font-semibold text-zinc-900">
                  Drag &amp; drop photos here to preview upload
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Target album:{" "}
                  <strong className="text-zinc-800">
                    {albums.find((a) => a.id === selectedAlbumId)?.title}
                  </strong>{" "}
                  · Supports JPG, PNG, WebP
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleFilesSelected(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#FAF9F6] px-5 py-2 text-xs font-semibold text-zinc-800 hover:border-[#143D2B] hover:text-[#143D2B]"
                >
                  Select Photos from Device
                </button>
              </div>

              {/* Preview Grid */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-zinc-900">
                  Album Preview Grid
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {uploadedPreviews
                    .filter((item) => item.albumId === selectedAlbumId)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-xl border border-stone-200 bg-white"
                      >
                        <div className="relative aspect-[4/3] w-full bg-stone-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.src}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="truncate p-2.5 text-xs text-zinc-600">
                          {item.name}
                        </p>
                      </div>
                    ))}
                  {uploadedPreviews.filter(
                    (item) => item.albumId === selectedAlbumId
                  ).length === 0 && (
                    <p className="col-span-full rounded-xl border border-stone-200 bg-white p-6 text-center text-xs text-zinc-500">
                      No photos in this album yet. Drop images above to preview
                      them here.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 4. DONATIONS LOG */}
          {activeTab === "donations" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-1 flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[220px] max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="search"
                      placeholder="Search donor, receipt, email or PAN..."
                      value={donationQuery}
                      onChange={(e) => setDonationQuery(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-white py-2 pl-9 pr-3.5 text-sm text-zinc-900 focus:border-[#143D2B] focus:outline-none"
                    />
                  </div>
                  <select
                    aria-label="Filter donation status"
                    value={donationStatusFilter}
                    onChange={(e) =>
                      setDonationStatusFilter(
                        e.target.value as "All" | DonationRecord["status"]
                      )
                    }
                    className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-zinc-800 focus:border-[#143D2B] focus:outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Completed">Completed</option>
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={exportDonationsCsv}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#143D2B] hover:text-[#143D2B]"
                >
                  <Download className="h-4 w-4" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 bg-[#F3F1EC] text-xs font-semibold uppercase tracking-wider text-zinc-600">
                    <tr>
                      <th className="px-4 py-3.5">Receipt</th>
                      <th className="px-4 py-3.5">Donor</th>
                      <th className="px-4 py-3.5">Support Tier</th>
                      <th className="px-4 py-3.5">Amount</th>
                      <th className="px-4 py-3.5">Method</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredDonations.map((d) => (
                      <tr key={d.id} className="hover:bg-[#FAF9F6]">
                        <td className="px-4 py-3.5 font-mono text-xs text-zinc-600">
                          {d.receiptNo}
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-zinc-900">
                            {d.donorName}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {d.email} {d.pan ? `· PAN: ${d.pan}` : ""}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-700">
                          {d.supportOption}{" "}
                          <span className="text-zinc-400">×{d.quantity}</span>
                        </td>
                        <td className="px-4 py-3.5 font-serif font-semibold text-[#143D2B]">
                          {formatINR(d.amount)}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-600">
                          {d.method}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              d.status === "Completed"
                                ? "bg-emerald-50 text-[#143D2B] border border-emerald-200"
                                : d.status === "Verified"
                                ? "bg-stone-100 text-zinc-800 border border-stone-200"
                                : "bg-amber-50 text-[#B45309] border border-amber-200"
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-500">
                          {d.createdAt}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredDonations.length === 0 && (
                  <p className="p-8 text-center text-sm text-zinc-500">
                    No matching donation records found.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Post Modal Drawer */}
      <AnimatePresence>
        {postDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPostDrawerOpen(false)}
              className="fixed inset-0 bg-zinc-900/40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-stone-200 bg-[#FAF9F6] p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <h2 className="font-serif text-xl font-semibold text-zinc-900">
                  {editingPost ? "Edit Story / Update" : "Create New Update"}
                </h2>
                <button
                  type="button"
                  onClick={() => setPostDrawerOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={savePost} className="mt-6 space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.title}
                    onChange={(e) =>
                      setPostForm({ ...postForm, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">
                      Category
                    </label>
                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          category: e.target.value as PostCategory,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                    >
                      <option value="Home Life">Home Life</option>
                      <option value="Education">Education</option>
                      <option value="Outreach">Outreach</option>
                      <option value="Health">Health</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">
                      Status
                    </label>
                    <select
                      value={postForm.status}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          status: e.target.value as "published" | "draft",
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Author
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.author}
                    onChange={(e) =>
                      setPostForm({ ...postForm, author: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Short Excerpt *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={postForm.excerpt}
                    onChange={(e) =>
                      setPostForm({ ...postForm, excerpt: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Article Body (separate paragraphs with a blank line)
                  </label>
                  <textarea
                    rows={6}
                    value={postForm.contentText}
                    onChange={(e) =>
                      setPostForm({ ...postForm, contentText: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-stone-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setPostDrawerOpen(false)}
                    className="rounded-full border border-stone-300 bg-white px-5 py-2 text-xs font-semibold text-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#143D2B] px-6 py-2 text-xs font-semibold text-white hover:bg-[#0F2E20]"
                  >
                    Save Update
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create Album Modal */}
      <AnimatePresence>
        {albumModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAlbumModalOpen(false)}
              className="fixed inset-0 bg-zinc-900/40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6"
            >
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h2 className="font-serif text-xl font-semibold text-zinc-900">
                  Create Gallery Album
                </h2>
                <button
                  type="button"
                  onClick={() => setAlbumModalOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={handleCreateAlbum} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Album Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Republic Day Celebration 2026"
                    value={newAlbumForm.title}
                    onChange={(e) =>
                      setNewAlbumForm({
                        ...newAlbumForm,
                        title: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">
                      Academic Year
                    </label>
                    <select
                      value={newAlbumForm.year}
                      onChange={(e) =>
                        setNewAlbumForm({
                          ...newAlbumForm,
                          year: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                    >
                      <option value="2025-26">2025-26</option>
                      <option value="2024-25">2024-25</option>
                      <option value="2023-24">2023-24</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700">
                      Event Type
                    </label>
                    <input
                      type="text"
                      value={newAlbumForm.eventType}
                      onChange={(e) =>
                        setNewAlbumForm({
                          ...newAlbumForm,
                          eventType: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={newAlbumForm.description}
                    onChange={(e) =>
                      setNewAlbumForm({
                        ...newAlbumForm,
                        description: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setAlbumModalOpen(false)}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#143D2B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F2E20]"
                  >
                    Create Album
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
