import Image from "next/image";
import { ArrowRight, X } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SAVED_ITEMS = [
  {
    name: "Sonic Velocity Trainer",
    brand: "Flux Apparel",
    price: "$99.99",
    originalPrice: "$140.00",
    onSale: true,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&q=80",
  },
  {
    name: "Zenith ANC Headset",
    brand: "Aster Home Goods",
    price: "$249.00",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&q=80",
  },
  {
    name: "Heritage Leather Tote",
    brand: "Canvas & Clay",
    price: "$185.00",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=300&q=80",
  },
  {
    name: "InstaFlix 3000 Camera",
    brand: "Retro Optics",
    price: "$75.00",
    image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=300&q=80",
  },
];

const RECOMMENDATION = {
  name: "Cyber-Silk Stiletto",
  price: "$225.00",
  originalPrice: "$375.00",
  onSale: true,
  image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80",
};

export default function SavedItemsPage() {
  return (
    <AccountShell>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Saved Items</CardTitle>
          <span className="text-sm text-muted-foreground">
            Track your must-haves and get alerts on price drops.
          </span>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SAVED_ITEMS.map((item) => (
              <div key={item.name} className="group relative rounded-xl border border-border p-3">
                <button
                  aria-label="Remove from saved items"
                  className="absolute right-4 top-4 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-foreground/60 shadow-sm hover:text-destructive"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                  {item.onSale && (
                    <Badge className="absolute left-2 top-2 z-10 bg-destructive text-destructive-foreground">
                      Sale
                    </Badge>
                  )}
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                <p className="mt-2 text-xs text-muted-foreground">{item.brand}</p>
                <p className="truncate text-sm font-medium">{item.name}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-semibold text-primary">{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {item.originalPrice}
                    </span>
                  )}
                </div>

                <Button size="sm" className="mt-3 w-full">
                  Add to Cart
                </Button>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-xl bg-accent/60 p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-primary">
                  Discover More
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Based on your Saved items, we think you'll love these
                  freshly curated picks.
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-lg bg-background p-2">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={RECOMMENDATION.image}
                    alt={RECOMMENDATION.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{RECOMMENDATION.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-primary">{RECOMMENDATION.price}</span>
                    <span className="text-xs text-muted-foreground line-through">
                      {RECOMMENDATION.originalPrice}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="/dashboard"
                className="mt-3 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Explore Recommendations <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
