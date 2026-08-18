"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  Package,
  Settings,
  Store,
  User,
  Heart,
} from "lucide-react";

import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Purchases", href: "/purchases", icon: Package },
  { label: "Favorites", href: "/favorites", icon: Heart },
  { label: "Messages", href: "/messages", icon: Mail },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0">
      <div className="flex h-full flex-col rounded-2xl bg-primary p-4 text-primary-foreground">
        <div className="mb-4 px-2">
          <Logo variant="inverted" />
          <p className="mt-2 text-xs text-primary-foreground/60">Buyer Portal</p>
        </div>

        <nav className="flex flex-col gap-1">
          {ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-primary-foreground/75 transition-colors hover:bg-white/10 hover:text-primary-foreground",
                  active && "bg-white text-primary hover:bg-white hover:text-primary"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Separator className="my-4 bg-white/15" />

        <Button
          variant="secondary"
          className="mt-auto w-full gap-2 bg-white/15 text-primary-foreground hover:bg-white/25"
        >
          <Store className="h-4 w-4" />
          Become a Seller
        </Button>
      </div>
    </aside>
  );
}