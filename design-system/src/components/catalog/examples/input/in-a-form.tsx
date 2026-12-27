"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";

export default function MonitorName() {
  const [name, setName] = useState("");

  return (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="monitor-name">Name</FieldLabel>
        <Input
          id="monitor-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Storefront"
          maxLength={80}
        />
        <FieldDescription>
          Shown in alerts and on the status page.
        </FieldDescription>
      </Field>
    </div>
  );
}
