"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { QuickSearchDialog } from "@/components/shared/quick-search-dialog";
import { QuickAddModal } from "@/components/shared/quick-add-modal";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar />
      <div className="nebula-surface flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto w-full max-w-7xl space-y-8 pb-24 lg:pb-10"
          >
            {children}
          </motion.div>
        </main>
      </div>
      <MobileBottomNav />
      <QuickSearchDialog />
      <QuickAddModal />
    </div>
  );
}
