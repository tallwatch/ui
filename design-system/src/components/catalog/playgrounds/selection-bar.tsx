"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";
import { useState } from "react";
import { toast } from "sonner";
import { MONITORS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  allSelected: [false, true],
  busy: [false, true],
} as const;

const TOTAL = MONITORS.length;
const SOME = 3;

const code = (_: string, { allSelected, busy }: { allSelected: boolean; busy: boolean }) =>
  `import { Button } from "@tallwatch/ui/primitives/button";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";

<SelectionBar
  label="Bulk monitor actions"
  count={${allSelected ? TOTAL : SOME}}
  totalCount={${TOTAL}}
  allSelected${allSelected ? "" : "={false}"}
  onSelectAll={selectAll}
  onClear={clear}${busy ? "\n  busy" : ""}
>
  <Button variant="outline" size="sm"${busy ? " disabled" : ""} onClick={pause}>
    Pause
  </Button>
</SelectionBar>`;

function Bar({ allSelected, busy, onClear }: { allSelected: boolean; busy: boolean; onClear: () => void }) {
  const [all, setAll] = useState(allSelected);
  const count = all ? TOTAL : SOME;
  const pause = () => {
    toast.success(`${count} monitors paused`);
    onClear();
  };
  return (
    <SelectionBar
      label="Bulk monitor actions"
      count={count}
      totalCount={TOTAL}
      allSelected={all}
      onSelectAll={() => setAll(true)}
      onClear={onClear}
      busy={busy}
    >
      <Button variant="outline" size="sm" disabled={busy} onClick={pause}>
        Pause
      </Button>
    </SelectionBar>
  );
}

export default function SelectionBarPlayground() {
  const [open, setOpen] = useState(false);
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <>
          <Button variant="outline" onClick={() => setOpen(!open)}>
            {open ? "Hide the bar" : "Select monitors"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">The bar opens at the bottom of the window.</p>
          {/* The key starts the count again, because Select all changes it too. */}
          {open ? <Bar key={String(props.allSelected)} {...props} onClear={() => setOpen(false)} /> : null}
        </>
      )}
    </Playground>
  );
}
