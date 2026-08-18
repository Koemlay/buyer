import Image from "next/image";
import { cn } from "@/lib/utils";
import logoSrc from "../phsar-digital.png";

type LogoProps = {
  className?: string;
  variant?: "default" | "inverted";
};

export function Logo({ className, variant = "default" }: LogoProps) {
  const isInverted = variant === "inverted";
  const wrapperClass = isInverted ? "bg-white p-1" : "bg-white p-1";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn("relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full", wrapperClass)}>
        <Image src={logoSrc} alt="Phsar Digital logo" fill className="object-contain" />
      </span>
      <span className="text-base font-semibold tracking-tight">Phsar Digital</span>
    </div>
  );
}
