"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";

const SECRET = "whsec_example_9f2c4e7a1d3b";

export default function WebhookSecret() {
  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="webhook-secret">Webhook secret</FieldLabel>
        <InputGroup>
          <InputGroupInput id="webhook-secret" value={SECRET} readOnly />
          <InputGroupAddon align="inline-end">
            <CopyButton
              value={SECRET}
              variant="ghost"
              size="icon-xs"
              aria-label="Copy webhook secret"
            />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
