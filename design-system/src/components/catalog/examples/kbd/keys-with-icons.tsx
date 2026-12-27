"use client";

import { ArrowDown, ArrowUp, CornerDownLeft } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";

export default function ListHints() {
  return (
    <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd>
          <Icon icon={ArrowUp} />
          <span className="sr-only">Up</span>
        </Kbd>
        <Kbd>
          <Icon icon={ArrowDown} />
          <span className="sr-only">Down</span>
        </Kbd>
        <span>to move</span>
      </KbdGroup>
      <KbdGroup>
        <Kbd>
          <Icon icon={CornerDownLeft} />
          <span className="sr-only">Enter</span>
        </Kbd>
        <span>to select</span>
      </KbdGroup>
    </div>
  );
}
