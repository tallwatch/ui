"use client";

import { Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";
import type { ReactNode } from "react";

export function Toolbar({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div
      role={label ? "group" : undefined}
      aria-label={label}
      data-slot="toolbar"
      className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-3 sm:gap-3"
    >
      {children}
    </div>
  );
}

export function ToolbarSearch({
  id,
  value,
  onValueChange,
  label,
  placeholder,
  shortcut,
}: {
  id?: string;
  value: string;
  onValueChange: (next: string) => void;
  label: string;
  placeholder?: string;
  shortcut?: ReactNode;
}) {
  return (
    <InputGroup className="h-8 w-full in-data-[slot=panel-actions]:h-7 sm:w-64">
      <InputGroupAddon align="inline-start">
        <Icon icon={Search} aria-hidden tone="muted" />
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={label}
        onChange={(e) => onValueChange(e.target.value)}
      />
      {shortcut && !value ? (
        <InputGroupAddon align="inline-end" className="max-sm:hidden">
          {shortcut}
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}

export function ToolbarActions({ children }: { children: ReactNode }) {
  return (
    <div className="ms-auto flex flex-wrap items-center gap-2">
      {children}
    </div>
  );
}
