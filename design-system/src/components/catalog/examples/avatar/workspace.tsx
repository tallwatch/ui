"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@tallwatch/ui/primitives/avatar";

const PINE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="#14532d"/>
  <path d="M20 7 31 29H9z" fill="#fff"/>
</svg>`;

const WORKSPACES = [
  {
    name: "Harbor & Pine",
    logo: `data:image/svg+xml,${encodeURIComponent(PINE)}`,
  },
  { name: "Harbor & Pine staging", logo: null },
];

export default function Workspaces() {
  return (
    <ul className="flex flex-col gap-4 text-sm">
      {WORKSPACES.map(({ name, logo }) => (
        <li key={name} className="flex items-center gap-3">
          <Avatar size="lg">
            {logo ? <AvatarImage src={logo} alt="" /> : null}
            <AvatarFallback kind="org">{name}</AvatarFallback>
          </Avatar>
          {name}
        </li>
      ))}
    </ul>
  );
}
