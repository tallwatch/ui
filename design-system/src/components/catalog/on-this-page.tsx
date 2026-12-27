"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Heading = { id: string; title: string };

export function OnThisPage() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState("");

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page has new headings.
  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>(`[data-toc]`)];
    setHeadings(nodes.map((node) => ({ id: node.id, title: node.textContent ?? "" })));
    // The current heading is the last one that has reached the top quarter of the window.
    const sync = () => {
      const passed = nodes.filter((node) => node.getBoundingClientRect().top < window.innerHeight / 4);
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      setCurrent((atEnd ? nodes.at(-1) : (passed.at(-1) ?? nodes[0]))?.id ?? "");
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [pathname]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label="On this page" className="sticky top-14 max-h-sheet overflow-y-auto text-xs">
      <p className="mb-3 font-medium text-foreground">On this page</p>
      <ul className="flex flex-col gap-2">
        {headings.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === current ? "location" : undefined}
              className="block truncate text-muted-foreground hover:text-foreground aria-[current=location]:text-foreground"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
