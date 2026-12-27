"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@tallwatch/ui/primitives/input-group";
import { useState } from "react";

export default function CheckTimeout() {
  const [seconds, setSeconds] = useState("15");

  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="timeout">Timeout</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="timeout"
            type="number"
            min={1}
            max={60}
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>seconds</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          A check fails after this many seconds.
        </FieldDescription>
      </Field>
    </div>
  );
}
