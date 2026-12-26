"use client";

import { Spinner } from "@tallwatch/ui/primitives/spinner";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof Spinner>["size"]>>({ default: true, sm: true, lg: true });

const TEXT_CODE = `<p role="status" className="flex items-center gap-2 text-sm">
  <Spinner />
  Searching monitors
</p>`;

export default function SpinnerSpecimen() {
  return (
    <>
      <Playground
        controls={{ size: SIZES }}
        code={(props) => `import { Spinner } from "@tallwatch/ui/primitives/spinner";

<Spinner${props} label="Loading" />`}
      >
        {(props) => <Spinner {...props} label="Loading" />}
      </Playground>
      <SpecimenSection title="Beside text" note="Screen readers hear the text and skip the spinner." code={TEXT_CODE}>
        <p role="status" className="flex items-center gap-2 text-sm">
          <Spinner />
          Searching monitors
        </p>
      </SpecimenSection>
    </>
  );
}
