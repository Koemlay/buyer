import Image from "next/image";

import { AccountShell } from "@/components/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Purchase = {
  name: string;
  vendor: string;
  price: string;
  date: string;
  status: "In Transit" | "Delivered" | "Cancelled";
  action: string;
  image: string;
};

const PURCHASES: Purchase[] = [
  {
    name: "Neon Pulse Runners",
    vendor: "Hyper Print Pro",
    price: "$124.00",
    date: "Ordered Jul 12, 2026",
    status: "In Transit",
    action: "Track Order",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=200&q=80",
  },
  {
    name: "Z-Series Smart Watch",
    vendor: "Aster Home Goods",
    price: "$299.00",
    date: "Delivered Jul 6, 2026",
    status: "Delivered",
    action: "Leave Review",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=200&q=80",
  },
  {
    name: "Studio Pro Headphones",
    vendor: "Aster Home Goods",
    price: "$189.00",
    date: "Delivered Jun 29, 2026",
    status: "Delivered",
    action: "Buy Again",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&q=80",
  },
  {
    name: "Urban Drift Loafers",
    vendor: "SoleForge",
    price: "$85.00",
    date: "Cancelled Jun 15, 2026",
    status: "Cancelled",
    action: "Order Again",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=200&q=80",
  },
];

const STATUS_VARIANT: Record<Purchase["status"], "secondary" | "success" | "outline"> = {
  "In Transit": "secondary",
  Delivered: "success",
  Cancelled: "outline",
};

function PurchaseRow({ item }: { item: Purchase }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-3 sm:flex-row sm:items-center">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{item.name}</p>
        <p className="text-xs text-muted-foreground">Sold by {item.vendor}</p>
        <p className="text-xs text-muted-foreground">{item.date}</p>
      </div>

      <Badge variant={STATUS_VARIANT[item.status]} className="uppercase">
        {item.status}
      </Badge>

      <p className="w-20 text-right text-sm font-semibold">{item.price}</p>

      <Button
        variant={item.status === "Cancelled" ? "outline" : "default"}
        size="sm"
        className="shrink-0"
      >
        {item.action}
      </Button>
    </div>
  );
}

export default function PurchasesPage() {
  return (
    <AccountShell>
      <Card>
        <CardHeader>
          <CardTitle>My Purchases</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="transit">In Transit</TabsTrigger>
              <TabsTrigger value="delivered">Delivered</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {PURCHASES.map((item) => (
                <PurchaseRow key={item.name} item={item} />
              ))}
            </TabsContent>

            <TabsContent value="transit" className="space-y-3">
              {PURCHASES.filter((p) => p.status === "In Transit").map((item) => (
                <PurchaseRow key={item.name} item={item} />
              ))}
            </TabsContent>

            <TabsContent value="delivered" className="space-y-3">
              {PURCHASES.filter((p) => p.status === "Delivered").map((item) => (
                <PurchaseRow key={item.name} item={item} />
              ))}
            </TabsContent>

            <TabsContent value="cancelled" className="space-y-3">
              {PURCHASES.filter((p) => p.status === "Cancelled").map((item) => (
                <PurchaseRow key={item.name} item={item} />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
