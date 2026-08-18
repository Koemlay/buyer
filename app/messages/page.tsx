"use client";

import Image from "next/image";
import { useState } from "react";
import { Paperclip, Search, Send } from "lucide-react";

import { AccountShell } from "@/components/account-shell";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Message = {
  fromMe: boolean;
  text?: string;
  image?: string;
  time: string;
};

type Conversation = {
  id: string;
  name: string;
  avatar: string;
  preview: string;
  time: string;
  unread?: boolean;
  messages: Message[];
};

const CONVERSATIONS: Conversation[] = [
  {
    id: "indigo-rebels",
    name: "Indigo Rebels",
    avatar: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=100&q=80",
    preview: "Thanks for your order! We've shipped it out.",
    time: "9:41 AM",
    unread: true,
    messages: [
      { fromMe: false, text: "Hi Alex! Thanks for your order, we've packed it up and it's on its way.", time: "9:12 AM" },
      { fromMe: true, text: "Awesome, thank you! Any tracking number yet?", time: "9:15 AM" },
      { fromMe: false, text: "Yep — should land in your inbox within the hour. Arriving in 2 days.", time: "9:18 AM" },
    ],
  },
  {
    id: "terra-forms",
    name: "Terra Forms",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    preview: "Glad you liked the vessel! Let us know if you need anything else.",
    time: "Yesterday",
    messages: [
      { fromMe: false, text: "Hey Alex, hope the Organic Clay Vessel arrived safely!", time: "Yesterday" },
      { fromMe: true, text: "It did — looks even better in person.", time: "Yesterday" },
      { fromMe: false, text: "So glad to hear it! Let us know if you need anything else.", time: "Yesterday" },
    ],
  },
  {
    id: "phsar-support",
    name: "Phsar Support",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    preview: "Your latest leather jacket photo looked great!",
    time: "Mon",
    messages: [
      { fromMe: false, text: "Quick question about the return you submitted last week.", time: "Mon" },
      {
        fromMe: false,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80",
        time: "Mon",
      },
      { fromMe: true, text: "That's the jacket in question — the stitching came loose.", time: "Mon" },
    ],
  },
];

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id);
  const active = CONVERSATIONS.find((c) => c.id === activeId)!;

  return (
    <AccountShell>
      <Card className="overflow-hidden p-0">
        <div className="grid h-[32rem] grid-cols-1 sm:grid-cols-[18rem_1fr]">
          <div className="flex flex-col border-r border-border">
            <div className="border-b border-border p-4">
              <h1 className="mb-3 font-semibold">Messages</h1>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search conversations" className="pl-9" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {CONVERSATIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    "flex w-full items-start gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-accent/50",
                    c.id === activeId && "bg-accent"
                  )}
                >
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage src={c.avatar} alt={c.name} />
                    <AvatarFallback>{c.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium">{c.name}</p>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{c.time}</span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{c.preview}</p>
                  </div>
                  {c.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <Avatar className="h-9 w-9">
                <AvatarImage src={active.avatar} alt={active.name} />
                <AvatarFallback>{active.name[0]}</AvatarFallback>
              </Avatar>
              <p className="font-medium">{active.name}</p>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {active.messages.map((m, i) => (
                <div key={i} className={cn("flex", m.fromMe ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-3.5 py-2 text-sm",
                      m.fromMe ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {m.image ? (
                      <div className="relative h-40 w-52 overflow-hidden rounded-lg">
                        <Image src={m.image} alt="Attachment" fill className="object-cover" />
                      </div>
                    ) : (
                      <p>{m.text}</p>
                    )}
                    <p
                      className={cn(
                        "mt-1 text-[10px]",
                        m.fromMe ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}
                    >
                      {m.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-border p-3">
              <button aria-label="Attach file" className="text-muted-foreground hover:text-foreground">
                <Paperclip className="h-4.5 w-4.5" />
              </button>
              <Input placeholder="Type a message…" className="flex-1" />
              <button
                aria-label="Send message"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </AccountShell>
  );
}
