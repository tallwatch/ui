"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import { useState } from "react";

function isJson(text: string) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

export default function RequestBody() {
  const [body, setBody] = useState(
    '{\n  "sku": "linen-apron",\n  "quantity": 1\n}',
  );
  const [left, setLeft] = useState(false);
  const wrong = left && !isJson(body);

  return (
    <div className="w-full max-w-md">
      <Field data-invalid={wrong || undefined}>
        <FieldLabel htmlFor="request-body">Request body</FieldLabel>
        <Textarea
          id="request-body"
          size="lg"
          mono
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onFocus={() => setLeft(false)}
          onBlur={() => setLeft(true)}
          aria-invalid={wrong || undefined}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
        />
        {wrong ? (
          <FieldError>
            This is not valid JSON. Check the commas and quotes.
          </FieldError>
        ) : (
          <FieldDescription>JSON, sent with every check.</FieldDescription>
        )}
      </Field>
    </div>
  );
}
