"use client";

import { Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@tallwatch/ui/primitives/avatar";

const DOT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <rect width="16" height="16" fill="#14532d"/>
  <path d="m8 3 5 9H3z" fill="#fff"/>
</svg>`;

const SITES = [
  {
    host: "www.harborpine.example",
    favicon: `data:image/svg+xml,${encodeURIComponent(DOT)}`,
  },
  { host: "api.harborpine.example", favicon: null },
];

export default function Sites() {
  return (
    <ul className="flex flex-col gap-3 text-sm">
      {SITES.map(({ host, favicon }) => (
        <li key={host} className="flex items-center gap-2">
          <Avatar size="xs">
            {favicon ? <AvatarImage src={favicon} alt="" /> : null}
            <AvatarFallback>
              <Icon icon={Globe} size="xs" />
            </AvatarFallback>
          </Avatar>
          {host}
        </li>
      ))}
    </ul>
  );
}
