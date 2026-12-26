import { Server } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";

type Logo = {
  label: string;
  file?: string;
  outline?: boolean;
};

const RED_HAT: Logo = { label: "Red Hat Enterprise Linux", file: "red-hat", outline: true };
const ORACLE: Logo = { label: "Oracle Linux", file: "oracle" };
const SUSE: Logo = { label: "SUSE Linux Enterprise", file: "suse" };
const TUX: Logo = { label: "Linux", file: "linux", outline: true };

const LOGOS: Record<string, Logo> = {
  ubuntu: { label: "Ubuntu", file: "ubuntu" },
  debian: { label: "Debian", file: "debian" },
  raspbian: { label: "Raspberry Pi OS", file: "raspberry-pi" },
  linuxmint: { label: "Linux Mint", file: "linux-mint" },
  redhat: RED_HAT,
  rhel: RED_HAT,
  centos: { label: "CentOS", file: "centos" },
  rocky: { label: "Rocky Linux", file: "rocky-linux" },
  almalinux: { label: "AlmaLinux", file: "almalinux" },
  fedora: { label: "Fedora", file: "fedora" },
  oracle: ORACLE,
  ol: ORACLE,
  sles: SUSE,
  sled: SUSE,
  suse: SUSE,
  arch: { label: "Arch Linux", file: "arch-linux" },
  alpine: { label: "Alpine Linux" },
};

const SYSTEMS: Record<string, Logo> = {
  windows: { label: "Windows", file: "windows" },
  darwin: { label: "macOS" },
  freebsd: { label: "FreeBSD" },
};

type OsInfo = { os?: string; platform?: string; version?: string };

const pick = (map: Record<string, Logo>, key: string | undefined) =>
  key && Object.hasOwn(map, key) ? map[key] : undefined;

function distroOf({ os, platform }: OsInfo): Logo | undefined {
  return pick(SYSTEMS, os) ?? pick(LOGOS, platform);
}

function osName({ os, platform, version }: OsInfo): string | undefined {
  if (os === "windows") return platform?.replace(/^Microsoft /, "") || "Windows";
  const v = os === "freebsd" ? version?.split("-")[0] : version;
  const known = distroOf({ os, platform });
  if (known) return v ? `${known.label} ${v}` : known.label;
  return os === "linux" ? TUX.label : undefined;
}

function OsIcon({
  os,
  platform,
  version,
  size = "lg",
}: OsInfo & {
  size?: "md" | "lg";
}) {
  const known = distroOf({ os, platform });
  const logo = known?.file ? known : os === "linux" ? TUX : undefined;
  if (!logo) return <Icon icon={Server} size={size} tone="muted" />;
  const px = size === "md" ? 16 : 20;
  return (
    <img
      src={`/brand/${logo.file}.svg`}
      alt=""
      aria-hidden
      title={osName({ os, platform, version })}
      width={px}
      height={px}
      className={cn(
        size === "md" ? "size-4" : "size-5",
        "shrink-0 object-contain",
        logo.outline && "dark:drop-shadow-xs dark:drop-shadow-foreground/60",
      )}
    />
  );
}

export { OsIcon, osName };
