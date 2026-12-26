"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";

const CURVES = [
  { name: "ease-out, duration-120", use: "Hover, press, every exit", motion: "ease-out duration-120" },
  { name: "ease-out, duration-180", use: "Toggles, accordions, sidebar width", motion: "ease-out duration-180" },
  { name: "ease-out, duration-240", use: "Bar and segment entrances", motion: "ease-out duration-240" },
  { name: "ease-in-out, duration-240", use: "Movement across the screen", motion: "ease-in-out duration-240" },
  { name: "ease-out, duration-300", use: "Sheets", motion: "ease-out duration-300" },
] as const;

export function FoundationMotion() {
  const [moved, setMoved] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div>
        <Button variant="outline" size="sm" onClick={() => setMoved((m) => !m)}>
          Play
        </Button>
      </div>
      {CURVES.map((c) => (
        <div key={c.name} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm font-medium">{c.name}</span>
            <span className="text-xs text-muted-foreground">{c.use}</span>
          </div>
          <div className="h-6 rounded-md bg-muted p-1">
            <div
              className={`size-4 rounded-xs bg-foreground transition-transform motion-reduce:transition-none ${c.motion} ${moved ? "translate-x-48" : "translate-x-0"}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
