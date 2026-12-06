"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Users, Globe, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

interface DashboardNavWrapperProps {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
  children: React.ReactNode;
}

export default function DashboardNavWrapper({ user, children }: DashboardNavWrapperProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleSignOut = () => {
    signOut({ callbackUrl: "/dashboard/login" });
  };

  return (
    <div className="min-h-screen bg-[#F4F2F4] flex flex-col md:flex-row">
      {/* Mobile Top Navigation Bar */}
      <header className="md:hidden fixed top-0 inset-x-0 h-16 bg-evergreen-900 text-white z-30 px-4 flex items-center justify-between border-b border-white/10 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 rounded-xl text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Growth<span className="text-brass-400">ora</span>
            </span>
            <span className="bg-brass-400 text-evergreen-900 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
              Admin
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs font-semibold text-white truncate max-w-[100px]">{user.name || "User"}</p>
            <p className="text-[10px] text-brass-400 font-medium uppercase tracking-wider">{user.role || "Viewer"}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-brass-400 text-evergreen-900 font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
            {(user.name?.[0] || "U").toUpperCase()}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="w-4 h-4 text-red-400" />
          </button>
        </div>
      </header>

      {/* Backdrop overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity animate-fade-in"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar (Desktop fixed, Mobile sliding drawer) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 md:w-64 bg-evergreen-900 text-white flex flex-col transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Brand & Mobile Close Button */}
        <div className="p-5 md:p-6 flex items-center justify-between border-b border-white/10 md:border-transparent">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Growth<span className="text-brass-400">ora</span>
            </span>
            <span className="bg-brass-400 text-evergreen-900 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Dashboard
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-4 md:py-6 space-y-2 overflow-y-auto">
          <Link
            href="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center space-x-3 px-4 py-3 bg-white/10 rounded-xl text-white font-medium shadow-xs hover:bg-white/15 transition-all"
          >
            <Users className="w-5 h-5 text-brass-400" />
            <span>Leads</span>
          </Link>

          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center space-x-3 px-4 py-3 text-white/75 hover:text-white hover:bg-white/10 rounded-xl font-medium transition-all group"
          >
            <Globe className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:text-brass-400 transition-all" />
            <span>Go to Website</span>
          </Link>
        </nav>

        {/* User Profile & Sign Out Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="px-4 py-3 flex flex-col">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-8 h-8 rounded-full bg-brass-400 text-evergreen-900 font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                {(user.name?.[0] || "U").toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-sm font-semibold block truncate text-white">{user.name || "User"}</span>
                <span className="text-[11px] text-brass-400 uppercase tracking-wider font-semibold block">
                  Role: {user.role || "Viewer"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs text-white/60 hover:text-white mt-3 flex items-center gap-1.5 transition-colors py-1.5 w-full text-left cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-red-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full min-w-0 md:ml-64 p-3 sm:p-6 lg:p-8 pt-20 md:pt-8 transition-all">
        {children}
      </main>
    </div>
  );
}
