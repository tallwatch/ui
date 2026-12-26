"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@tallwatch/ui/primitives/input-otp";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";

const RIGHT = "123456";

const FIELD_CODE = `<Field data-invalid={wrong || undefined}>
  <FieldLabel htmlFor="code">Code</FieldLabel>
  <InputOTP id="code" maxLength={6} value={code} onChange={setCode} onComplete={verify} aria-invalid={wrong || undefined}>
    {/* two groups of three slots */}
  </InputOTP>
  {wrong ? (
    <FieldError>That code did not match.</FieldError>
  ) : (
    <FieldDescription>The 6-digit code from your authenticator app.</FieldDescription>
  )}
</Field>`;

const SLOTS = (
  <>
    <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
      <InputOTPSlot index={2} />
    </InputOTPGroup>
    <InputOTPGroup>
      <InputOTPSlot index={3} />
      <InputOTPSlot index={4} />
      <InputOTPSlot index={5} />
    </InputOTPGroup>
  </>
);

export default function InputOtpSpecimen() {
  const [digits, setDigits] = useState("1234");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const wrong = result === "wrong";
  return (
    <>
      <Playground
        controls={{ "aria-invalid": [false, true], disabled: [false, true] }}
        code={(props) => `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@tallwatch/ui/primitives/input-otp";

<InputOTP maxLength={6}${props} aria-label="Code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`}
      >
        {(props) => (
          <div className="w-full max-w-sm">
            <InputOTP maxLength={6} value={digits} onChange={setDigits} {...props} aria-label="Code">
              {SLOTS}
            </InputOTP>
          </div>
        )}
      </Playground>
      <SpecimenSection title="In a field" note="Type or paste 123456 to have it accepted. Any other code is refused." code={FIELD_CODE}>
        <div className="w-full max-w-sm">
          <Field data-invalid={wrong || undefined}>
            <FieldLabel htmlFor="otp-code">Code</FieldLabel>
            <InputOTP
              id="otp-code"
              maxLength={6}
              value={code}
              onChange={setCode}
              onComplete={(next: string) => {
                setResult(next === RIGHT ? "right" : "wrong");
                if (next !== RIGHT) setCode("");
              }}
              aria-invalid={wrong || undefined}
            >
              {SLOTS}
            </InputOTP>
            {wrong ? (
              <FieldError>That code did not match.</FieldError>
            ) : (
              <FieldDescription>
                {result === "right" ? "Code accepted." : "The 6-digit code from your authenticator app."}
              </FieldDescription>
            )}
          </Field>
        </div>
      </SpecimenSection>
    </>
  );
}
