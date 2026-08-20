import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  invert?: boolean;
  className?: string;
  href?: string;
};

export function Logo({ invert = false, className, href = "/" }: LogoProps) {
  return (
    <Link href={href} className={cn("inline-flex items-center", className)}>
      <Image
        src={invert ? "/brand/logo-white.png" : "/brand/logo.png"}
        alt="Thunder Edge Technologies"
        width={359}
        height={116}
        className="h-10 w-auto sm:h-11"
        priority
      />
    </Link>
  );
}
