import { ChevronDown, Heart, MapPin, Menu, Search, ShoppingBag, Store, User } from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NAV_LINKS = [
  { label: "Home", href: "/", dropdown: false },
  { label: "Offers", href: "/offers", dropdown: true },
  { label: "Brands", href: "/brands", dropdown: true },
  { label: "Stores", href: "/stores", dropdown: true },
  { label: "All Products", href: "/products", dropdown: false },
];

function IconWithBadge({
  icon: Icon,
  count,
  label,
}: {
  icon: typeof Heart;
  count?: number;
  label: string;
}) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} className="relative">
      <Icon className="h-5 w-5 text-foreground/70" />
      {typeof count === "number" && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
          {count}
        </span>
      )}
    </Button>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="container flex h-16 items-center gap-6">
        <Logo />

        <div className="relative hidden flex-1 max-w-md md:block">
          <Input
            placeholder="Search Products…"
            className="rounded-full border-transparent bg-secondary pr-10"
          />
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <div className="ml-auto flex items-center gap-1">
          <IconWithBadge icon={Heart} count={2} label="Wishlist" />
          <IconWithBadge icon={User} label="Account" />
          <div className="flex items-center gap-2 pl-1">
            <div className="relative">
              <Button variant="ghost" size="icon" aria-label="Cart">
                <ShoppingBag className="h-5 w-5 text-foreground/70" />
              </Button>
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                2
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-xs text-muted-foreground">Cart</p>
              <p className="text-sm font-semibold">0.00 $</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-primary">
        <div className="container flex h-11 items-center gap-6 text-sm text-primary-foreground">
          <button className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 font-medium">
            <Menu className="h-4 w-4" />
            Select Category
            <ChevronDown className="h-3.5 w-3.5" />
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 text-primary-foreground/90 transition-colors hover:text-primary-foreground"
              >
                {link.label}
                {link.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </a>
            ))}
          </nav>

          <button
            aria-label="Store locator"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary"
          >
            <Store className="h-3.5 w-3.5" />
          </button>

          <Button
            size="sm"
            variant="secondary"
            className="ml-auto gap-1.5 bg-white/15 text-primary-foreground hover:bg-white/25"
          >
            <MapPin className="h-3.5 w-3.5" />
            Phnom Penh
          </Button>
        </div>
      </div>
    </header>
  );
}
