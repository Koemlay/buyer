import Image from "next/image";

import { AccountShell } from "@/components/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ORDERS = [
  {
    name: "Recycled Boucle Zip Front Jacket",
    orderId: "#PD-88213",
    date: "Jul 12, 2026",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80",
  },
  {
    name: "Porcelain Pour-Over Coffee Set",
    orderId: "#PD-88190",
    date: "Jul 9, 2026",
    status: "In Transit",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&q=80",
  },
  {
    name: "Nyx Sport Sneaker, Volt Green",
    orderId: "#PD-88052",
    date: "Jun 30, 2026",
    status: "Processing",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=200&q=80",
  },
];

const STATUS_VARIANT: Record<string, "success" | "secondary" | "outline"> = {
  Delivered: "success",
  "In Transit": "secondary",
  Processing: "outline",
};

export default function OrdersPage() {
  return (
    <AccountShell>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>My Orders</CardTitle>
          <span className="text-sm text-muted-foreground">
            {ORDERS.length} orders placed in the past
          </span>
        </CardHeader>
        <CardContent className="space-y-3">
          {ORDERS.map((order) => (
            <div
              key={order.orderId}
              className="flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={order.image} alt={order.name} fill className="object-cover" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{order.name}</p>
                <p className="text-xs text-muted-foreground">
                  {order.orderId} &middot; Placed {order.date}
                </p>
              </div>

              <Badge variant={STATUS_VARIANT[order.status]}>{order.status}</Badge>

              <Button variant="outline" size="sm" className="shrink-0">
                View Order
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </AccountShell>
  );
}
