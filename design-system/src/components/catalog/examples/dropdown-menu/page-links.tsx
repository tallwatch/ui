"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import Link from "next/link";
import { useState } from "react";

const PAGES = [
  { href: "#status", label: "Status" },
  { href: "#incidents", label: "Incidents" },
  { href: "#maintenance", label: "Maintenance" },
];

export default function PageLinks() {
  const [current, setCurrent] = useState("#incidents");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Pages
        <Icon icon={ChevronDown} data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {PAGES.map(({ href, label }) => (
          <DropdownMenuItem
            key={href}
            render={<Link href={href} />}
            aria-current={href === current ? "page" : undefined}
            onClick={() => setCurrent(href)}
          >
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
