import { Camera } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function EditProfilePage() {
  return (
    <AccountShell>
      <Card>
        <CardHeader>
          <CardTitle>Edit Profile</CardTitle>
          <CardDescription>Keep your details current so buyers and vendors recognize you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative">
              <Avatar className="h-16 w-16">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80"
                  alt="Alex Chen"
                />
                <AvatarFallback>AC</AvatarFallback>
              </Avatar>
              <button
                aria-label="Change photo"
                className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"
              >
                <Camera className="h-3 w-3" />
              </button>
            </div>
            <div>
              <p className="font-medium">Alex Chen</p>
              <p className="text-sm text-muted-foreground">Member since Jan 2021</p>
            </div>

            <div className="ml-auto w-full max-w-[12rem]">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Profile Strength</span>
                <span className="font-medium text-primary">80%</span>
              </div>
              <Progress value={80} />
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Alex" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Chen" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location">Location</Label>
            <Input id="location" defaultValue="Seattle, WA" />
          </div>

          <Separator />

          <div>
            <h3 className="mb-3 text-sm font-semibold">Social Media Connections</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="instagramHandle">Instagram</Label>
                <Input id="instagramHandle" placeholder="instagram.com/username" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="twitterHandle">Twitter / X</Label>
                <Input id="twitterHandle" placeholder="x.com/username" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button>Save Changes</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold text-destructive">Deactivate Account</h3>
            <p className="text-sm text-muted-foreground">
              This will temporarily hide your profile until you sign back in.
            </p>
          </div>
          <Button variant="destructive" className="shrink-0">
            Deactivate
          </Button>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
