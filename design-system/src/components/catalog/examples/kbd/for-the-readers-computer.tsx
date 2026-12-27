"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

const subscribe = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export default function SaveButton() {
  // The server cannot know the computer, so it renders Ctrl first.
  const mac = useSyncExternalStore(subscribe, isMac, () => false);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline" onClick={() => toast.success("Saved")} />
        }
      >
        Save
      </TooltipTrigger>
      <TooltipContent>
        Save changes
        <KbdGroup>
          <Kbd>{mac ? "Cmd" : "Ctrl"}</Kbd>
          <Kbd>S</Kbd>
        </KbdGroup>
      </TooltipContent>
    </Tooltip>
  );
}
