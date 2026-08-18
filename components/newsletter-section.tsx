import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";

export function NewsletterSection() {
  return (
    <div className="bg-[#eeebf8]">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 lg:flex-row lg:py-8">
        <div className="w-full max-w-xl text-center lg:text-left">
          <h3 className="text-3xl font-bold tracking-[-0.06em] text-foreground md:text-[2.1rem]">
            Sign up for Phsar Digital News &amp; Offers
          </h3>
          <p className="mt-2 text-base text-muted-foreground md:text-lg">
            Be the first to know about exclusive deals, new arrivals, and marketplace insights!
          </p>
        </div>

        <form className="flex w-full max-w-[540px] items-center gap-3 rounded-[1.25rem] border border-[#d8d0f2] bg-white px-3 py-3 shadow-[0_8px_20px_rgba(92,72,165,0.06)]">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f3effd] text-primary">
            <Mail className="h-6 w-6" />
          </div>

          <input
            type="email"
            defaultValue="Phsar.Digital@com.kh"
            aria-label="Email address"
            className="min-w-0 flex-1 border-0 bg-transparent text-base font-medium text-foreground outline-none placeholder:text-[#7b6ca7]"
          />

          <Button type="submit" className="h-14 shrink-0 rounded-xl bg-primary px-6 text-base font-semibold shadow-none hover:bg-primary/90">
            <span className="flex items-center gap-2">
              Sign up
              <ArrowRight className="h-4 w-4" />
            </span>
          </Button>
        </form>
      </div>
    </div>
  );
}
