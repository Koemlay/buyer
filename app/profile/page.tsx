import Link from "next/link";
import { Facebook, Instagram, MapPin, Pencil, Sparkles, Twitter } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const STATS = [
  { label: "Total Orders", value: "124" },
  { label: "Reviews", value: "48" },
  { label: "Followers", value: "2.1k" },
];

const SOCIAL_LINKS = [
  { icon: Instagram, label: "Instagram", handle: "@alexchen" },
  { icon: Twitter, label: "Twitter", handle: "@alexchen" },
  { icon: Facebook, label: "Facebook", handle: "Alex Chen" },
];

const INTERESTS = ["Vintage Tech", "Sustainability", "DIY Upcycling", "Gift Guide", "Off-Grid Living"];

export default function ProfilePage() {
  return (
    <AccountShell>
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80"
                  alt="Alex Chen"
                />
                <AvatarFallback>AC</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-semibold">Alex Chen</h1>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  San Francisco, CA
                </p>
              </div>
            </div>
            <Button asChild className="gap-2">
              <Link href="/profile/edit">
                <Pencil className="h-3.5 w-3.5" />
                Edit Profile
              </Link>
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-3 divide-x divide-border rounded-xl border border-border">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-3 text-center">
                <div className="text-lg font-semibold leading-none">{stat.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h2 className="mb-2 text-sm font-semibold">Bio</h2>
            <p className="text-sm text-muted-foreground">
              Product designer by night, vintage-tech collector by night. I'm
              passionate about giving old electronics new life and sharing
              honest reviews on the gear that actually earns a spot on the
              shelf.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="mb-3 text-sm font-semibold">Social Links</h2>
            <div className="space-y-2">
              {SOCIAL_LINKS.map((social) => (
                <div
                  key={social.label}
                  className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <social.icon className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{social.handle}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="mb-3 text-sm font-semibold">Personal Interests</h2>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-primary/20 bg-accent/40">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <Badge className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Elite Curator
          </Badge>
          <h2 className="text-lg font-semibold">Want to share your own unique style?</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Launch your own storefront on Phsar Digital and start selling to
            thousands of buyers who already trust the marketplace.
          </p>
          <Button size="lg" variant="secondary" className="mt-1 bg-white">
            Launch Your Store
          </Button>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
