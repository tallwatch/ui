"use client";

import { Check, CircleCheck } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const CODE = `import { Button } from "@tallwatch/ui/primitives/button";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";

{count > 0 ? (
  <SelectionBar
    count={count}
    totalCount={totalCount}
    allSelected={allSelected}
    onSelectAll={onSelectAll}
    onClear={onClear}
    busy={bulk.isPending}
    label="Bulk incident actions"
  >
    <Button type="button" variant="outline" size="sm" aria-label="Acknowledge" onClick={acknowledge} disabled={bulk.isPending}>
      <Icon icon={Check} fill="duotone" />
      <span className="hidden sm:inline">Acknowledge</span>
    </Button>
  </SelectionBar>
) : null}`;

const TOTAL = 42;

export default function SelectionBarSpecimen() {
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const select = (next: number, working = false) => {
    setCount(next);
    setBusy(working);
  };
  return (
    <SpecimenSection code={CODE} title="On a table" note="Press a button, and the bar appears at the bottom of the screen.">
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => select(1)}>Select 1 incident</Button>
        <Button variant="outline" size="sm" onClick={() => select(15)}>Select 15 incidents</Button>
        <Button variant="outline" size="sm" onClick={() => select(TOTAL)}>Select all 42</Button>
        <Button variant="outline" size="sm" onClick={() => select(15, true)}>Action running</Button>
        <Button variant="ghost" size="sm" onClick={() => select(0)}>Hide</Button>
      </div>
      {count > 0 ? (
        <SelectionBar
          count={count}
          totalCount={TOTAL}
          allSelected={count === TOTAL}
          onSelectAll={() => setCount(TOTAL)}
          onClear={() => select(0)}
          busy={busy}
          label="Bulk incident actions"
        >
          <Button variant="outline" size="sm" disabled={busy} aria-label="Acknowledge">
            <Icon icon={Check} fill="duotone" />
            <span className="hidden sm:inline">Acknowledge</span>
          </Button>
          <Button variant="outline" size="sm" disabled={busy} aria-label="Resolve">
            <Icon icon={CircleCheck} fill="duotone" />
            <span className="hidden sm:inline">Resolve</span>
          </Button>
        </SelectionBar>
      ) : null}
    </SpecimenSection>
  );
}
