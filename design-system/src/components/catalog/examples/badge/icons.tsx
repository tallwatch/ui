"use client";

import { ArrowDown } from "@tallwatch/ui/icons";
import { Badge } from "@tallwatch/ui/primitives/badge";

export default function BadgeIcons() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Badge variant="success">Delivered</Badge>
      <Badge variant="success" icon={ArrowDown}>
        12% fewer errors
      </Badge>
      <Badge variant="success" icon={null}>
        Verified
      </Badge>
    </div>
  );
}
