"use client";

import { Download } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";
import { useState } from "react";
import { toast } from "sonner";

const TOTAL = 128;
const ON_THIS_PAGE = ["alex@", "priya@", "jonas@"];

type Selection = { everyone: boolean; except: string[] };
const NOBODY: Selection = { everyone: false, except: [] };

export default function SelectEverySubscriber() {
  const [{ everyone, except }, setSelection] = useState(NOBODY);
  const count = everyone ? TOTAL - except.length : except.length;

  const toggle = (id: string) =>
    setSelection({
      everyone,
      except: except.includes(id)
        ? except.filter((other) => other !== id)
        : [...except, id],
    });

  return (
    <div className="flex flex-col gap-3">
      {ON_THIS_PAGE.map((id) => (
        <Label key={id}>
          <Checkbox
            checked={except.includes(id) !== everyone}
            onCheckedChange={() => toggle(id)}
          />
          {id}harborpine.example
        </Label>
      ))}
      <p className="text-sm text-muted-foreground">
        Showing 3 of {TOTAL} subscribers
      </p>
      {count > 0 ? (
        <SelectionBar
          label="Bulk subscriber actions"
          count={count}
          totalCount={TOTAL}
          allSelected={count === TOTAL}
          onSelectAll={() => setSelection({ everyone: true, except: [] })}
          onClear={() => setSelection(NOBODY)}
        >
          <Button
            variant="outline"
            size="sm"
            aria-label="Export"
            onClick={() => toast.success(`Exported ${count} subscribers`)}
          >
            <Icon icon={Download} />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </SelectionBar>
      ) : null}
    </div>
  );
}
