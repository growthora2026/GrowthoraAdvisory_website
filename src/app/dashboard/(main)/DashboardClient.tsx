"use client";

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { normalizePhone, getISTDateKey } from "@/lib/leadLimit";
import { RefreshCw } from "lucide-react";

export type Lead = {
  _id: string;
  formName: string;
  sourceUrl: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  stage: string;
  message: string;
  status: string;
  submittedAt: string;
  isDeleted?: boolean;
  deletedAt?: string;
};

const getPathname = (urlStr: string) => {
  try {
    return new URL(urlStr).pathname;
  } catch {
    return urlStr;
  }
};

type TabType = "active" | "all" | "trash";

export default function DashboardClient({ initialLeads, userRole }: { initialLeads: Lead[], userRole: string }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [activeTab, setActiveTab] = useState<TabType>("active"); // Default view: Active leads only
  
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formFilter, setFormFilter] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showDuplicatesOnly, setShowDuplicatesOnly] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [duplicateModalOpen, setDuplicateModalOpen] = useState(false);
  const [infoModalMessage, setInfoModalMessage] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [userOtpInput, setUserOtpInput] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLeads(initialLeads);
  }, [initialLeads]);

  const statuses = ["All", "New", "Contacted", "In Progress", "Closed"];
  const forms = ["All", ...Array.from(new Set(initialLeads.map(l => l.formName || "Unknown")))];

  // Active vs Soft-Deleted (Trash) Leads
  const activeLeads = useMemo(() => leads.filter(l => !l.isDeleted), [leads]);
  const trashLeads = useMemo(() => leads.filter(l => Boolean(l.isDeleted)), [leads]);

  // Calculate same-day duplicate entries (Only among ACTIVE leads)
  const { sameDateDuplicates, leadDuplicateMeta } = useMemo(() => {
    const groups: Record<string, Lead[]> = {};
    
    activeLeads.forEach((lead) => {
      const phoneNorm = normalizePhone(lead.phone);
      if (!phoneNorm || phoneNorm.length < 7) return;
      const dateKey = getISTDateKey(lead.submittedAt);
      const groupKey = `${phoneNorm}_${dateKey}`;
      
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(lead);
    });

    const duplicates: Lead[] = [];
    const meta: Record<string, { isDuplicate: boolean; totalInGroup: number; groupKey: string }> = {};

    Object.entries(groups).forEach(([groupKey, group]) => {
      if (group.length > 1) {
        // Leads are sorted newest first. Keep primary (index 0), mark rest as duplicates
        duplicates.push(...group.slice(1));
        group.forEach((lead, idx) => {
          meta[lead._id] = {
            isDuplicate: idx > 0,
            totalInGroup: group.length,
            groupKey,
          };
        });
      }
    });

    return { sameDateDuplicates: duplicates, leadDuplicateMeta: meta };
  }, [activeLeads]);

  // Base list depending on selected tab
  const currentTabBaseLeads = useMemo(() => {
    if (activeTab === "active") return activeLeads;
    if (activeTab === "trash") return trashLeads;
    return leads; // "all"
  }, [activeTab, activeLeads, trashLeads, leads]);

  // Filtered Leads based on current Tab + Search + Status + Form + Date Filters
  const filteredLeads = useMemo(() => {
    return currentTabBaseLeads.filter(lead => {
      if (activeTab === "active" && showDuplicatesOnly && !leadDuplicateMeta[lead._id]?.isDuplicate) {
        return false;
      }
      const matchSearch = lead.name?.toLowerCase().includes(search.toLowerCase()) || 
                          lead.email?.toLowerCase().includes(search.toLowerCase()) ||
                          lead.phone?.includes(search);
      const matchStatus = statusFilter === "All" || lead.status === statusFilter;
      const matchForm = formFilter === "All" || lead.formName === formFilter;
      
      let matchDate = true;
      if (startDate || endDate) {
        const leadDate = new Date(lead.submittedAt).getTime();
        const start = startDate ? new Date(startDate).getTime() : 0;
        
        if (endDate) {
           const endDateObj = new Date(endDate);
           endDateObj.setHours(23, 59, 59, 999);
           matchDate = leadDate >= start && leadDate <= endDateObj.getTime();
        } else {
           matchDate = leadDate >= start;
        }
      }

      return matchSearch && matchStatus && matchForm && matchDate;
    });
  }, [currentTabBaseLeads, search, statusFilter, formFilter, startDate, endDate, showDuplicatesOnly, leadDuplicateMeta, activeTab]);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    if (userRole !== "Admin") {
      alert("Only Admins can change status.");
      return;
    }
    
    setUpdatingId(leadId);
    try {
      const res = await fetch("/api/leads/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, status: newStatus }),
      });
      if (res.ok) {
        setLeads(prev => prev.map(l => l._id === leadId ? { ...l, status: newStatus } : l));
      } else {
        alert("Failed to update status.");
      }
    } catch {
      alert("An error occurred while updating.");
    } finally {
      setUpdatingId(null);
      router.refresh();
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedLeads(filteredLeads.map(l => l._id));
    } else {
      setSelectedLeads([]);
    }
  };

  const handleSelectLead = (id: string) => {
    setSelectedLeads(prev => prev.includes(id) ? prev.filter(lId => lId !== id) : [...prev, id]);
  };

  const openDeleteModal = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(code);
    setUserOtpInput("");
    setDeleteModalOpen(true);
  };

  const openDuplicateCleanModal = () => {
    if (sameDateDuplicates.length === 0) {
      setInfoModalMessage("Koi same-date duplicate lead nahi mili! Sabhi entries alag-alag dates ya unique numbers ki hain.");
      return;
    }
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(code);
    setUserOtpInput("");
    setDuplicateModalOpen(true);
  };

  // Permanent Delete for manual selected deletion
  const handleDeleteSubmit = async () => {
    if (userOtpInput !== otpCode) return;
    setIsDeleting(true);
    const count = selectedLeads.length;
    try {
      const res = await fetch("/api/leads/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedLeads, permanent: true }),
      });
      if (res.ok) {
        setLeads(prev => prev.filter(l => !selectedLeads.includes(l._id)));
        setSelectedLeads([]);
        setDeleteModalOpen(false);
        setInfoModalMessage(`Safaltapoorvak ${count} leads permanently delete kardi gayi hain.`);
      } else {
        alert("Failed to delete leads.");
      }
    } catch {
      alert("An error occurred during deletion.");
    } finally {
      setIsDeleting(false);
      router.refresh();
    }
  };

  // SOFT DELETE for duplicates (moves them to Trash tab for retrieval)
  const handleDuplicateDeleteSubmit = async () => {
    if (userOtpInput !== otpCode) return;
    setIsDeleting(true);
    const duplicateIds = sameDateDuplicates.map(d => d._id);
    try {
      const res = await fetch("/api/leads/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: duplicateIds, permanent: false }),
      });
      if (res.ok) {
        const nowIso = new Date().toISOString();
        setLeads(prev => prev.map(l => duplicateIds.includes(l._id) ? { ...l, isDeleted: true, deletedAt: nowIso } : l));
        setSelectedLeads(prev => prev.filter(id => !duplicateIds.includes(id)));
        setDuplicateModalOpen(false);
        setInfoModalMessage(`Safaltapoorvak ${duplicateIds.length} same-date duplicate entries ko Soft-Delete (Trash) kar diya gaya hai! Aap Trash tab se inhein kabhi bhi restore/retrieve kar sakte hain.`);
      } else {
        alert("Failed to delete duplicate leads.");
      }
    } catch {
      alert("An error occurred during duplicate deletion.");
    } finally {
      setIsDeleting(false);
      router.refresh();
    }
  };

  // Restore soft-deleted leads back to active status
  const handleRestoreSubmit = async (idsToRestore: string[]) => {
    if (idsToRestore.length === 0) return;
    setIsRestoring(true);
    try {
      const res = await fetch("/api/leads/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: idsToRestore }),
      });
      if (res.ok) {
        setLeads(prev => prev.map(l => idsToRestore.includes(l._id) ? { ...l, isDeleted: false, deletedAt: undefined } : l));
        setSelectedLeads(prev => prev.filter(id => !idsToRestore.includes(id)));
        setInfoModalMessage(`Safaltapoorvak ${idsToRestore.length} leads ko Active Leads me restore/retrieve kar diya gaya hai!`);
      } else {
        alert("Failed to restore leads.");
      }
    } catch {
      alert("An error occurred during restore.");
    } finally {
      setIsRestoring(false);
      router.refresh();
    }
  };

  const exportToCSV = () => {
    if (filteredLeads.length === 0) {
      alert("No data to export.");
      return;
    }
    const headers = ["Name", "Email", "Phone", "Company", "Form Name", "Status", "Date Submitted", "Message", "Is Deleted"];
    const rows = filteredLeads.map(lead => [
      `"${lead.name || ""}"`,
      `"${lead.email || ""}"`,
      `"${lead.phone || ""}"`,
      `"${lead.company || ""}"`,
      `"${lead.formName || ""}"`,
      `"${lead.status || ""}"`,
      `"${new Date(lead.submittedAt).toLocaleDateString("en-IN")}"`,
      `"${(lead.message || "").replace(/"/g, '""')}"`,
      `"${lead.isDeleted ? "Yes (Trash)" : "No (Active)"}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Leads_Export_${activeTab}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.leads && Array.isArray(data.leads)) {
          setLeads(data.leads);
        }
      }
      router.refresh();
      const now = new Date();
      setLastRefreshedAt(
        now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
      );
    } catch (err) {
      console.error("Refresh error:", err);
      router.refresh();
    } finally {
      setTimeout(() => {
        setIsRefreshing(false);
      }, 600);
    }
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-neutral-200/80 overflow-hidden w-full">
      
      {/* Top Header Row: Tabs & Quick Actions */}
      <div className="px-3 sm:px-6 py-3 sm:py-4 border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50/80 via-white to-neutral-50/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
        
        {/* Navigation Tabs: Active (Default) vs All vs Trash */}
        <div className="flex items-center gap-1 sm:gap-1.5 bg-neutral-100/90 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-neutral-200/60 shadow-inner overflow-x-auto max-w-full">
          <button
            onClick={() => { setActiveTab("active"); setSelectedLeads([]); }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "active"
                ? "bg-white text-evergreen-900 shadow-sm border border-neutral-200/50"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-white/50"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-evergreen-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Active Leads</span>
            <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold ${activeTab === "active" ? "bg-evergreen-100 text-evergreen-900" : "bg-neutral-200/80 text-neutral-600"}`}>
              {activeLeads.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab("all"); setSelectedLeads([]); setShowDuplicatesOnly(false); }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "all"
                ? "bg-white text-slate-900 shadow-sm border border-neutral-200/50"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-white/50"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <span>All Leads</span>
            <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold ${activeTab === "all" ? "bg-slate-200 text-slate-800" : "bg-neutral-200/80 text-neutral-600"}`}>
              {leads.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab("trash"); setSelectedLeads([]); setShowDuplicatesOnly(false); }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "trash"
                ? "bg-white text-red-700 shadow-sm border border-neutral-200/50"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-white/50"
            }`}
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Trash</span>
            <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold ${activeTab === "trash" ? "bg-red-100 text-red-800" : "bg-neutral-200/80 text-neutral-600"}`}>
              {trashLeads.length}
            </span>
          </button>
        </div>

        {/* Top Right Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {activeTab !== "trash" && userRole === "Admin" && sameDateDuplicates.length > 0 && (
            <button
              onClick={openDuplicateCleanModal}
              className="flex items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold transition-all border whitespace-nowrap cursor-pointer shadow-xs bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100 active:scale-95"
              title="Same date me ek hi number se aayi duplicate entries ko Soft-Delete karke Trash me bhejein"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Clean Duplicates</span>
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] sm:text-[11px] font-extrabold shadow-2xs">
                {sameDateDuplicates.length}
              </span>
            </button>
          )}

          {activeTab !== "trash" && userRole === "Admin" && selectedLeads.length > 0 && (
            <button 
              onClick={openDeleteModal}
              className="flex items-center gap-1.5 sm:gap-2 rounded-xl bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold hover:bg-red-700 transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              <span>Delete ({selectedLeads.length})</span>
            </button>
          )}

          {activeTab === "trash" && userRole === "Admin" && selectedLeads.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleRestoreSubmit(selectedLeads)}
                disabled={isRestoring}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold hover:bg-emerald-700 transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>{isRestoring ? "Restoring..." : `Restore (${selectedLeads.length})`}</span>
              </button>
              
              <button 
                onClick={openDeleteModal}
                className="flex items-center gap-1.5 rounded-xl bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold hover:bg-red-700 transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
              >
                Delete ({selectedLeads.length})
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Search, Date & Status Toolbar */}
      <div className="p-3 sm:p-5 border-b border-neutral-200/60 bg-neutral-50/40 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3 sm:gap-4">
        
        {/* Left: Search Bar & Count Badges */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1">
          {/* Search Box */}
          <div className="relative w-full sm:min-w-[260px] flex-1 max-w-md">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder={`Search ${activeTab === "active" ? "active" : activeTab === "all" ? "all" : "deleted"} leads by name, phone, or email...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-neutral-200/90 bg-white px-3.5 py-2 pl-10 text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-evergreen-600 focus:ring-2 focus:ring-evergreen-600/20 transition-all shadow-2xs"
            />
            {search && (
              <button 
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs font-bold bg-neutral-100 hover:bg-neutral-200 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Leads Count Badge */}
          <div className="flex items-center gap-2 whitespace-nowrap bg-white px-3 py-1.5 rounded-xl border border-neutral-200/80 shadow-2xs text-xs font-semibold text-neutral-700">
            <span className={`w-2 h-2 rounded-full ${activeTab === "active" ? "bg-evergreen-600 animate-pulse" : activeTab === "all" ? "bg-blue-600" : "bg-red-500"}`}></span>
            <span>{filteredLeads.length} Leads</span>
          </div>

          {/* Toggle View Duplicates Only Button */}
          {activeTab === "active" && sameDateDuplicates.length > 0 && (
            <button
              type="button"
              onClick={() => setShowDuplicatesOnly(!showDuplicatesOnly)}
              className={`flex items-center gap-1.5 sm:gap-2 whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer shadow-2xs ${
                showDuplicatesOnly
                  ? "bg-amber-500 text-white border-amber-600 shadow-sm ring-2 ring-amber-400/30"
                  : "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100/80"
              }`}
              title="Click to view only same-date duplicate entries"
            >
              <span className={`w-2 h-2 rounded-full ${showDuplicatesOnly ? "bg-white animate-ping" : "bg-amber-500"}`}></span>
              <span>{showDuplicatesOnly ? "Showing Duplicates" : `Duplicates: ${sameDateDuplicates.length}`}</span>
              {showDuplicatesOnly && (
                <span className="ml-1 text-[10px] bg-black/15 px-1.5 py-0.5 rounded-full">✕ Reset</span>
              )}
            </button>
          )}
        </div>
        
        {/* Right: Date Range Picker & Status Filter */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          
          {/* Date Range Picker */}
          <div className="flex items-center gap-1.5 bg-white rounded-xl border border-neutral-200/90 px-2.5 sm:px-3 py-1.5 shadow-2xs text-xs text-neutral-700 max-w-full overflow-x-auto">
            <span className="text-neutral-400 text-xs shrink-0">📅</span>
            <input 
              type="date" 
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)} 
              className="bg-transparent border-none text-[11px] sm:text-xs text-neutral-700 outline-none cursor-pointer max-w-[105px] sm:max-w-none"
              title="Start Date"
            />
            <span className="text-neutral-400 text-[10px] sm:text-[11px] font-medium shrink-0">to</span>
            <input 
              type="date" 
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)} 
              className="bg-transparent border-none text-[11px] sm:text-xs text-neutral-700 outline-none cursor-pointer max-w-[105px] sm:max-w-none"
              title="End Date"
            />
            {(startDate || endDate) && (
              <button 
                onClick={() => { setStartDate(""); setEndDate(""); }}
                className="text-neutral-400 hover:text-neutral-700 text-xs ml-1 font-bold cursor-pointer shrink-0"
                title="Clear date filter"
              >
                ✕
              </button>
            )}
          </div>
          
          {/* Status Filter */}
          <div className="relative min-w-[110px] sm:min-w-[125px] flex-1 sm:flex-initial">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-neutral-200/90 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 outline-none focus:border-evergreen-600 focus:ring-2 focus:ring-evergreen-600/20 shadow-2xs cursor-pointer appearance-none pr-7"
            >
              {statuses.map(s => <option key={s} value={s}>{s === "All" ? "All Statuses" : s}</option>)}
            </select>
            <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Refresh Button in Toolbar */}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-300 px-3 sm:px-3.5 py-1.5 text-xs font-bold shadow-2xs transition-all hover:shadow active:scale-95 whitespace-nowrap cursor-pointer flex-1 sm:flex-initial disabled:opacity-70"
            title="Reload newest leads"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-evergreen-700 ${isRefreshing ? "animate-spin text-evergreen-600" : ""}`} />
            <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
          </button>

          {/* Export CSV Button */}
          <button 
            onClick={exportToCSV}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-evergreen-900 hover:bg-evergreen-800 px-3 sm:px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-all hover:shadow active:scale-95 whitespace-nowrap cursor-pointer flex-1 sm:flex-initial"
            title="Download current filtered leads as CSV"
          >
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* SEPARATE Dedicated Form Dropdown Row */}
      <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-neutral-50/60 border-b border-neutral-200/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <label htmlFor="form-select-filter" className="text-xs font-bold text-neutral-600 uppercase tracking-wider flex items-center gap-1.5 shrink-0">
            <svg className="w-4 h-4 text-neutral-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span>Filter By Form:</span>
          </label>
          <div className="relative w-full sm:min-w-[280px]">
            <select
              id="form-select-filter"
              value={formFilter}
              onChange={(e) => setFormFilter(e.target.value)}
              className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-neutral-800 outline-none focus:border-evergreen-600 focus:ring-2 focus:ring-evergreen-600/20 shadow-2xs cursor-pointer appearance-none pr-8"
            >
              {forms.map((f) => {
                const count = f === "All" 
                  ? currentTabBaseLeads.length 
                  : currentTabBaseLeads.filter(l => l.formName === f).length;
                return (
                  <option key={f} value={f}>
                    {f === "All" ? `All Forms (${count} Leads)` : `${f} (${count})`}
                  </option>
                );
              })}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs">
              ▼
            </div>
          </div>
        </div>

        {formFilter !== "All" && (
          <button
            type="button"
            onClick={() => setFormFilter("All")}
            className="text-xs text-neutral-500 hover:text-red-600 font-semibold cursor-pointer underline underline-offset-2 transition-colors self-end sm:self-auto"
          >
            Reset Form Filter
          </button>
        )}
      </div>

      {/* Table with mobile scroll indicator */}
      <div className="overflow-x-auto w-full">
        <div className="md:hidden px-4 py-2 bg-neutral-100/80 text-neutral-600 text-[11px] font-medium flex items-center justify-between border-b border-neutral-200/60">
          <span>👉 Swipe horizontally for all lead details</span>
          <span className="text-neutral-400">↔ Scroll</span>
        </div>
        <table className="w-full text-left text-sm min-w-[760px]">
          <thead className="bg-neutral-50/50 border-b border-neutral-200/60 text-neutral-600 font-semibold uppercase tracking-wider text-[0.75rem]">
            <tr>
              {userRole === "Admin" && (
                <th className="px-6 py-5 w-10">
                  <input 
                    type="checkbox" 
                    className="rounded border-neutral-300 text-evergreen-600 focus:ring-evergreen-600 cursor-pointer w-4 h-4"
                    checked={filteredLeads.length > 0 && selectedLeads.length === filteredLeads.length}
                    onChange={handleSelectAll}
                  />
                </th>
              )}
              <th className="px-6 py-5">Name / Contact</th>
              <th className="px-6 py-5">Form Details</th>
              <th className="px-6 py-5">Message / Info</th>
              <th className="px-6 py-5">Date (IST)</th>
              {activeTab === "trash" && <th className="px-6 py-5">Deleted At</th>}
              <th className="px-6 py-5 text-right">Status / Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={userRole === "Admin" ? (activeTab === "trash" ? 7 : 6) : 5} className="px-6 py-8 text-center text-neutral-500">
                  {activeTab === "trash"
                    ? "Trash is empty! No soft-deleted leads found."
                    : (showDuplicatesOnly ? "No same-date duplicate leads found!" : "No leads found matching your criteria.")}
                </td>
              </tr>
            ) : (
              filteredLeads.map(lead => {
                const meta = !lead.isDeleted ? leadDuplicateMeta[lead._id] : undefined;
                const isDuplicate = meta?.isDuplicate;
                const isPrimaryWithDuplicates = !isDuplicate && (meta?.totalInGroup || 0) > 1;

                return (
                  <tr 
                    key={lead._id} 
                    className={`transition-colors ${
                      lead.isDeleted
                        ? "bg-red-50/20 hover:bg-red-50/40"
                        : isDuplicate 
                        ? "bg-amber-50/80 hover:bg-amber-100/80 border-l-4 border-l-amber-500" 
                        : isPrimaryWithDuplicates
                        ? "bg-blue-50/25 hover:bg-blue-50/50 border-l-4 border-l-blue-400/60"
                        : "hover:bg-neutral-50/50"
                    }`}
                  >
                    {userRole === "Admin" && (
                      <td className="px-6 py-4 align-top w-10">
                        <input 
                          type="checkbox" 
                          className="rounded border-neutral-300 text-evergreen-600 focus:ring-evergreen-600 cursor-pointer w-4 h-4"
                          checked={selectedLeads.includes(lead._id)}
                          onChange={() => handleSelectLead(lead._id)}
                        />
                      </td>
                    )}
                    <td className="px-6 py-4 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-ink">{lead.name || "N/A"}</span>
                        {isDuplicate && (
                          <span 
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-200 text-amber-950 border border-amber-300 shadow-2xs" 
                            title="Same phone number submitted multiple times on this date"
                          >
                            <svg className="w-3 h-3 text-amber-800 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            Duplicate Entry
                          </span>
                        )}
                        {isPrimaryWithDuplicates && (
                          <span 
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-100 text-blue-900 border border-blue-200" 
                            title="Primary (latest) entry on this date with other repeat submissions"
                          >
                            Primary ({meta?.totalInGroup} today)
                          </span>
                        )}
                        {lead.isDeleted && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                            🗑️ Soft-Deleted (Trash)
                          </span>
                        )}
                      </div>
                      <div className="text-neutral-500 text-xs">{lead.email}</div>
                      <div className="text-neutral-600 font-medium text-xs mt-0.5 flex items-center gap-1.5">
                        <span>{lead.phone}</span>
                        {isDuplicate && (
                          <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded border border-amber-200">
                            Repeat Submission
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 mb-1">
                        {lead.formName || "Unknown Form"}
                      </div>
                      {lead.sourceUrl && (
                        <div className="text-xs text-neutral-400 max-w-[200px] truncate" title={lead.sourceUrl}>
                          {getPathname(lead.sourceUrl)}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top max-w-xs">
                      {lead.company && <div className="text-xs font-semibold text-neutral-700 mb-1">{lead.company} {lead.stage ? `(${lead.stage})` : ""}</div>}
                      <div className="text-neutral-600 text-xs line-clamp-3" title={lead.message}>
                        {lead.message || "No message provided."}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top text-neutral-500 text-xs whitespace-nowrap">
                      {new Date(lead.submittedAt).toLocaleDateString("en-IN", { 
                        day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" 
                      })}
                    </td>
                    {activeTab === "trash" && (
                      <td className="px-6 py-4 align-top text-red-600/80 text-xs whitespace-nowrap">
                        {lead.deletedAt ? new Date(lead.deletedAt).toLocaleDateString("en-IN", {
                          day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                        }) : "Recently"}
                      </td>
                    )}
                    <td className="px-6 py-4 align-top text-right">
                      {lead.isDeleted ? (
                        userRole === "Admin" && (
                          <button
                            onClick={() => handleRestoreSubmit([lead._id])}
                            disabled={isRestoring}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-300 text-xs font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
                            title="Restore this lead back to Active Leads"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Restore
                          </button>
                        )
                      ) : userRole === "Admin" ? (
                        <select
                          value={lead.status || "New"}
                          onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                          disabled={updatingId === lead._id}
                          className={`text-xs font-semibold rounded-full px-3 py-1 outline-none border cursor-pointer
                            ${lead.status === 'Closed' ? 'bg-neutral-100 text-neutral-600 border-neutral-200' : 
                              lead.status === 'Contacted' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              lead.status === 'In Progress' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                              'bg-green-50 text-green-700 border-green-200'}
                          `}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Closed">Closed</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                          ${lead.status === 'Closed' ? 'bg-neutral-100 text-neutral-600' : 
                            lead.status === 'Contacted' ? 'bg-blue-50 text-blue-700' :
                            lead.status === 'In Progress' ? 'bg-orange-50 text-orange-700' :
                            'bg-green-50 text-green-700'}
                        `}>
                          {updatingId === lead._id ? "..." : (lead.status || "New")}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Normal Selected Delete Confirmation Modal (PERMANENT DELETE) - Rendered via Portal at Screen Center */}
      {mounted && deleteModalOpen && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl my-auto relative border border-slate-100">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-5">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Permanently Delete {selectedLeads.length} Leads?</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              Ye action permanent hai aur database se in {selectedLeads.length} leads ko poori tarah delete kar dega.
            </p>
            <p className="text-slate-500 text-xs mb-5 font-medium">
              Confirm karne ke liye neeche diya gaya 4-digit code enter karein:
            </p>
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-center mb-5">
              <span className="text-2xl font-mono font-bold tracking-widest text-slate-800">{otpCode}</span>
            </div>
            
            <input 
              type="text" 
              maxLength={4}
              value={userOtpInput}
              onChange={(e) => setUserOtpInput(e.target.value)}
              placeholder="Type code here..."
              className="w-full text-center text-lg tracking-widest font-mono rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all mb-6"
            />
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteSubmit}
                disabled={userOtpInput !== otpCode || isDeleting}
                className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Date-wise Duplicate Cleaning Confirmation Modal (SOFT DELETE) - Rendered via Portal at Screen Center */}
      {mounted && duplicateModalOpen && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl my-auto relative border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              Soft Delete {sameDateDuplicates.length} Same-Date Duplicates?
            </h3>
            
            <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs text-amber-900 mb-5 leading-relaxed space-y-1.5">
              <p className="font-semibold">
                ✓ Soft Delete: Ye duplicate entries permanent delete nahi hongi, balki Trash me move hongi jisse aap jab chahein inhein restore/retrieve kar sakein.
              </p>
              <p className="text-amber-800">
                ✓ Date Safety: Sirf same date me ek hi number se aayi repeat entries trash hongi. Alag date par aayi hui entries bilkul safe rahengi.
              </p>
            </div>

            {/* Preview list of duplicates to move to trash */}
            <div className="mb-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Duplicates to move to Trash ({sameDateDuplicates.length}):
              </div>
              <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 bg-slate-50/50 text-xs">
                {sameDateDuplicates.map((dup) => (
                  <div key={dup._id} className="p-2.5 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-bold text-slate-800">{dup.name || "Anonymous"}</span>
                      <span className="text-slate-500 ml-2">({dup.phone})</span>
                      <div className="text-[11px] text-slate-400">{dup.formName}</div>
                    </div>
                    <div className="text-right text-slate-500 whitespace-nowrap font-medium text-[11px]">
                      {new Date(dup.submittedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-slate-600 text-xs mb-3 font-medium">
              Action confirm karne ke liye neeche diya gaya 4-digit code enter karein:
            </p>
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-center mb-4">
              <span className="text-2xl font-mono font-bold tracking-widest text-slate-800">{otpCode}</span>
            </div>
            
            <input 
              type="text" 
              maxLength={4}
              value={userOtpInput}
              onChange={(e) => setUserOtpInput(e.target.value)}
              placeholder="Type code here..."
              className="w-full text-center text-lg tracking-widest font-mono rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all mb-5"
            />
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setDuplicateModalOpen(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors cursor-pointer text-sm"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button 
                onClick={handleDuplicateDeleteSubmit}
                disabled={userOtpInput !== otpCode || isDeleting}
                className="flex-1 py-3 px-4 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm shadow-md"
              >
                {isDeleting ? "Moving to Trash..." : `Move ${sameDateDuplicates.length} Duplicates to Trash`}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Info / Toast Modal - Rendered via Portal at Screen Center */}
      {mounted && infoModalMessage && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl text-center my-auto relative border border-slate-100">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Notification</h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {infoModalMessage}
            </p>
            <button
              onClick={() => setInfoModalMessage(null)}
              className="w-full py-2.5 px-4 rounded-xl bg-evergreen-900 text-white font-semibold hover:bg-evergreen-800 transition-colors cursor-pointer text-sm"
            >
              OK
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
