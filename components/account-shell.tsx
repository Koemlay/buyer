import type { ReactNode } from "react";

import { AccountSidebar } from "@/components/account-sidebar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function AccountShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell-bg min-h-screen">
      <SiteHeader />
      <main className="container flex gap-6 py-8">
        <AccountSidebar />
        <div className="min-w-0 flex-1 space-y-6">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
