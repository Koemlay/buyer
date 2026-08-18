import Image from "next/image";

import { Headset, Mail, MapPin, MessageCircle, Phone, Recycle, Star, TicketCheck } from "lucide-react";

import { NewsletterSection } from "@/components/newsletter-section";
import logoSrc from "../phsar-digital.png";

const COLUMNS = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Press & Media", "Privacy Policy", "Terms & Conditions", "Acceptable Use Policy"],
  },
  {
    title: "Make Money with Us",
    links: [
      "Sell product on Phsar Digital",
      "Sell on Amazon Business",
      "Merchant Portal",
      "Merchant Support",
      "Partner With Us",
      "Advertising",
      "Help Center",
      "Community",
    ],
  },
  {
    title: "Let Us Help You",
    links: [
      "Brand Directory",
      "Customer Service",
      "Your Account",
      "Your Order",
      "Shipping Rates & Policies",
      "Returns & Replacements",
    ],
  },
];

const TRUST_BADGES = [
  { icon: Recycle, lines: ["100% Secure", "Checkout"] },
  { icon: Headset, lines: ["24/7 Dedicated", "Support"] },
  { icon: Star, lines: ["Thousands of", "Genuine Reviews"] },
];

const CONTACT_DETAILS = [
  { icon: Phone, label: "+012********" },
  { icon: Mail, label: "Phsar.Digital@com.kh" },
  { icon: TicketCheck, label: "Support ticket" },
  { icon: MapPin, label: "street 124, Toul Kork, Cambodia" },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 bg-background text-foreground">
      <NewsletterSection />

      <div className="container py-12">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-start">
          <div className="flex flex-col items-start">
            <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full md:h-32 md:w-32">
              <Image src={logoSrc} alt="Phsar Digital logo" fill className="object-contain p-2" />
            </div>
            <h2 className="mt-6 text-[2.6rem] font-black leading-none tracking-[-0.07em] text-foreground md:text-[3.5rem]">
              Phsar Digital
            </h2>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 text-xl font-bold tracking-[-0.04em] text-foreground">{col.title}</h4>
              <ul className="space-y-3 text-base text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-primary">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container py-7">
          <div className="grid gap-8 md:grid-cols-3">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.lines.join("-")} className="flex items-center justify-center gap-3 text-primary">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1eeff]">
                  <badge.icon className="h-5 w-5" />
                </div>
                <div className="text-left text-[1.15rem] font-bold uppercase leading-tight tracking-[-0.05em]">
                  {badge.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
     <div className="border-t border-border">
        <div className="container py-5">
          <div className="mb-6 flex items-center gap-4 text-sm">
            <span className="font-medium text-primary">Start A Conversation</span>
            <div className="flex-1 flex items-center">
              <div className="hidden sm:block flex-1 h-px bg-border" />
              <span className="px-4 font-medium text-primary">Address</span>
              <div className="hidden sm:block flex-1 h-px bg-border" />
            </div>
          </div>

          <div className="flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="flex items-center gap-3">
                <detail.icon className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">{detail.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
