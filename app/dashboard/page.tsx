import Image from "next/image";
import { ArrowRight, Heart, Star } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const STATS = [
  {
    label: "Active Orders",
    value: 2,
    delta: "+2 this week",
    tone: "filled" as const,
  },
  {
    label: "Saved Items",
    value: 15,
    delta: "+3 added this week",
    tone: "muted" as const,
  },
  {
    label: "Favorite Shops",
    value: 8,
    delta: "2 new this month",
    tone: "light" as const,
  },
];

const RECENT_ORDERS = [
  {
    name: "Recycled Patchwork Denim",
    vendor: "Indigo Rebels",
    status: "In Transit" as const,
    progress: { step: "Step 2 of 3 — arriving in 2 days", percent: 60 },
    action: "Track",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80",
  },
  {
    name: "Organic Clay Vessel",
    vendor: "Terra Forms",
    status: "Delivered" as const,
    action: "Rate",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=200&q=80",
  },
];

const RECOMMENDED = [
  {
    brand: "Flux Apparel",
    name: "Recycled Knit Runner",
    rating: 4.5,
    reviews: 128,
    price: "$124.00",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&q=80",
  },
  {
    brand: "Canvas & Clay",
    name: "Solar-Dyed Tote",
    rating: 4.8,
    reviews: 64,
    price: "$89.00",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=300&q=80",
  },
  {
    brand: "Chrono Circle",
    name: "Ocean Plastic Chrono",
    rating: 4.3,
    reviews: 212,
    price: "$195.00",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=300&q=80",
  },
  {
    brand: "EcoSonic",
    name: "Bamboo Wireless Bud",
    rating: 4.6,
    reviews: 97,
    price: "$75.00",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80",
  },
];

export default function DashboardPage() {
  return (
    <AccountShell>
      <Card>
        <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold">Hello, Alex!</h1>
            <p className="text-sm text-muted-foreground">
              Ready to discover something unique today?
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "flex min-w-[9.5rem] flex-col gap-1.5 rounded-xl px-4 py-3",
                  stat.tone === "filled" && "bg-primary text-primary-foreground",
                  stat.tone === "muted" && "bg-secondary",
                  stat.tone === "light" && "bg-accent/60"
                )}
              >
                <span
                  className={cn(
                    "text-[11px] font-medium uppercase tracking-wide",
                    stat.tone === "filled" ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {stat.label}
                </span>
                <span className="text-2xl font-semibold leading-none">{stat.value}</span>
                <span
                  className={cn(
                    "text-xs",
                    stat.tone === "filled" ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {stat.delta}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Recent Orders</h2>
            <a href="/orders" className="flex items-center gap-1 text-sm text-primary hover:underline">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            {RECENT_ORDERS.map((order) => (
              <div
                key={order.name}
                className="flex flex-col gap-3 rounded-xl border border-border p-3 sm:flex-row sm:items-center"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image src={order.image} alt={order.name} fill className="object-cover" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{order.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Vendor: <a href="#" className="text-primary hover:underline">{order.vendor}</a>
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant={order.status === "Delivered" ? "success" : "secondary"} className="uppercase">
                      {order.status}
                    </Badge>
                  </div>

                  {order.progress && (
                    <div className="mt-2 max-w-xs">
                      <p className="mb-1 text-[11px] text-muted-foreground">{order.progress.step}</p>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${order.progress.percent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <Button
                  variant={order.status === "Delivered" ? "outline" : "default"}
                  size="sm"
                  className="shrink-0 sm:self-center"
                >
                  {order.action}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <h2 className="font-semibold">Recommended for You</h2>
            <Badge variant="secondary" className="text-primary">
              Sustainability Meets Style
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {RECOMMENDED.map((product) => (
              <div key={product.name} className="group">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <button
                    aria-label="Save to wishlist"
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-foreground/70 shadow-sm transition-colors hover:text-primary"
                  >
                    <Heart className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{product.brand}</p>
                <p className="truncate text-sm font-medium">{product.name}</p>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {product.rating} <span>({product.reviews})</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">{product.price}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
