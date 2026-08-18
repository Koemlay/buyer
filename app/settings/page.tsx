import { AlertTriangle, KeyRound, Mail, MapPin, Plus, ShieldCheck } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

const SECURITY_ROWS = [
  {
    icon: Mail,
    title: "Email Address",
    description: "alex.chen@phsar.digital",
    action: "Change Email",
  },
  {
    icon: KeyRound,
    title: "Password",
    description: "Last changed 3 months ago",
    action: "Update Password",
  },
];

const NOTIFICATIONS = [
  { id: "order-updates", label: "Order Updates", description: "Shipping, delivery, and order status changes.", defaultChecked: true },
  { id: "promotional-offers", label: "Promotional Offers", description: "Sales, discounts, and new arrivals.", defaultChecked: false },
  { id: "vendor-messages", label: "Vendor Messages", description: "New messages from sellers you've ordered from.", defaultChecked: true },
];

const ADDRESSES = [
  { label: "Home", name: "Alex Chen", line: "142 Evergreen Terrace", city: "Springfield, OH 45501" },
  { label: "Office", name: "Alex Chen", line: "88 Accountable Place", city: "New York, NY 10001" },
];

export default function SettingsPage() {
  return (
    <AccountShell>
      <div>
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure your account security, notifications, and billing preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Account Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {SECURITY_ROWS.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-primary">
                  <row.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{row.title}</p>
                  <p className="text-xs text-muted-foreground">{row.description}</p>
                </div>
              </div>
              <button className="text-sm font-medium text-primary hover:underline">{row.action}</button>
            </div>
          ))}

          <div className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-medium">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {NOTIFICATIONS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0"
            >
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
              <Switch defaultChecked={item.defaultChecked} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Shipping Addresses</CardTitle>
          <button className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            <Plus className="h-3.5 w-3.5" />
            Add New Address
          </button>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {ADDRESSES.map((addr) => (
            <div key={addr.label} className="rounded-xl border border-border p-4">
              <div className="mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold">{addr.label}</span>
              </div>
              <p className="text-sm">{addr.name}</p>
              <p className="text-sm text-muted-foreground">{addr.line}</p>
              <p className="text-sm text-muted-foreground">{addr.city}</p>
              <button className="mt-3 text-sm font-medium text-primary hover:underline">Edit</button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Danger Zone
          </CardTitle>
          <CardDescription>Deactivate your account. Your profile will be hidden until you sign back in.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Deactivate Account</Button>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
