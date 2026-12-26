"use client";

import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof Textarea>["size"]>>({ default: true, md: true, lg: true, xl: true });
const COMMENT =
  "The Storefront timed out in 4 of 6 regions for 11 minutes after the 14:01 deploy. Rolled back, and it was up again at 14:13.";

const FIELD_CODE = `<Field>
  <FieldLabel htmlFor="http-body">Request body</FieldLabel>
  <Textarea
    id="http-body"
    size="md"
    mono
    defaultValue='{"sku":"linen-apron","quantity":1}'
    spellCheck={false}
    autoCapitalize="off"
    autoCorrect="off"
    autoComplete="off"
  />
</Field>`;

export default function TextareaSpecimen() {
  return (
    <>
      <Playground
        controls={{ size: SIZES, "aria-invalid": [false, true], disabled: [false, true] }}
        code={(props) => `import { Textarea } from "@tallwatch/ui/primitives/textarea";

<Textarea${props}
  aria-label="Comment"
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  maxLength={10_000}
/>`}
      >
        {(props) => (
          <div className="w-full max-w-md">
            <Textarea {...props} aria-label="Comment" defaultValue={COMMENT} />
          </div>
        )}
      </Playground>
      <SpecimenSection title="For code" note="The monospace style, for a request body or a webhook template." code={FIELD_CODE}>
        <div className="w-full max-w-md">
          <Field>
            <FieldLabel htmlFor="ta-http-body">Request body</FieldLabel>
            <Textarea
              id="ta-http-body"
              size="md"
              mono
              defaultValue='{"sku":"linen-apron","quantity":1}'
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
            />
          </Field>
        </div>
      </SpecimenSection>
    </>
  );
}
