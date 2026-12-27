"use client";

import { Eye, EyeOff } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";
import { useState } from "react";

export default function WebhookSecret() {
  const [secret, setSecret] = useState("pine-harbor-example");
  const [shown, setShown] = useState(false);

  return (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="webhook-secret">Webhook secret</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="webhook-secret"
            type={shown ? "text" : "password"}
            autoComplete="new-password"
            spellCheck={false}
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={shown ? "Hide secret" : "Show secret"}
              onClick={() => setShown(!shown)}
            >
              <Icon icon={shown ? EyeOff : Eye} />
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
