"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { SITE_URL } from "../seo/page-metadata";
import { BrandIcon } from "./brand-icon";

const ASSISTANTS = [
  { name: "v0", href: "https://v0.app/" },
  { name: "ChatGPT", href: "https://chatgpt.com/" },
  { name: "Claude", href: "https://claude.ai/new" },
] as const;

/** The page as Markdown: on the clipboard, in a tab, or as the start of a chat with an assistant. */
export function PageMenu({ slug, text }: { slug: string; text: string }) {
  const markdown = `/${slug}/index.md`;
  const question = `Read ${SITE_URL}${markdown} and help me use it in my project.`;
  return (
    <ButtonGroup aria-label="This page as Markdown">
      <CopyButton value={text} variant="outline" size="sm">
        Copy page
      </CopyButton>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="icon-sm" />} aria-label="More ways to use this page">
          <Icon icon={ChevronDown} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem render={<a href={markdown} target="_blank" rel="noreferrer" />}>
            <BrandIcon name="Markdown" />
            View as Markdown
          </DropdownMenuItem>
          {ASSISTANTS.map(({ name, href }) => (
            <DropdownMenuItem
              key={name}
              render={<a href={`${href}?q=${encodeURIComponent(question)}`} target="_blank" rel="noreferrer" />}
            >
              <BrandIcon name={name} />
              Open in {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
