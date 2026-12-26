import { cn } from "@tallwatch/ui/lib/cn";
import { SERVICE_LOGOS } from "./service-logos";

type ServiceLogoName = keyof typeof SERVICE_LOGOS;

const LOGO_SIZE = { sm: "size-3.5", md: "size-4", lg: "size-6" };

/** The logo of the software a service runs (nginx, Postgres, Node…), sized like a small icon. */
function ServiceLogo({ name, size = "sm" }: { name: ServiceLogoName; size?: "sm" | "md" | "lg" }) {
  const logo: { title: string; color: string | null; d: string } = SERVICE_LOGOS[name];
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("shrink-0", LOGO_SIZE[size], !logo.color && "text-foreground")}
      fill={logo.color ?? "currentColor"}
    >
      <title>{logo.title}</title>
      <path d={logo.d} />
    </svg>
  );
}

export { ServiceLogo, type ServiceLogoName };
