"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@tallwatch/ui/primitives/input-otp";
import { useState } from "react";

export default function PairingCode() {
  const [code, setCode] = useState("K7P");

  return (
    <div className="w-full max-w-60">
      <Field>
        <FieldLabel htmlFor="pairing-code">Pairing code</FieldLabel>
        <InputOTP
          id="pairing-code"
          maxLength={4}
          pattern="^[A-Za-z0-9]+$"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="characters"
          value={code}
          onChange={(next) => setCode(next.toUpperCase())}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
        <FieldDescription>
          The 4 characters on the other screen.
        </FieldDescription>
      </Field>
    </div>
  );
}
