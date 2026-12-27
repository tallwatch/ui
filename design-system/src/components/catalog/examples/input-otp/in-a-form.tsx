"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@tallwatch/ui/primitives/input-otp";
import { useState } from "react";
import { toast } from "sonner";

// Stands in for your request. Only 123456 is right.
const verify = (code: string) =>
  new Promise<boolean>((resolve) =>
    setTimeout(() => resolve(code === "123456"), 1000),
  );

export default function SignInCode() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "refused">("idle");
  const refused = state === "refused";

  const check = async (entered: string) => {
    setState("checking");
    const right = await verify(entered);
    setCode("");
    setState(right ? "idle" : "refused");
    if (right) toast.success("Signed in");
  };

  return (
    <div className="w-full max-w-sm">
      <Field data-invalid={refused || undefined}>
        <FieldLabel htmlFor="sign-in-code">Code</FieldLabel>
        <InputOTP
          id="sign-in-code"
          maxLength={6}
          value={code}
          onChange={setCode}
          onComplete={check}
          readOnly={state === "checking"}
          aria-invalid={refused || undefined}
        >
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
        </InputOTP>
        {refused ? (
          <FieldError>
            That code did not match. Try the next one.
          </FieldError>
        ) : (
          <FieldDescription>
            The 6 digits in your authenticator app.
          </FieldDescription>
        )}
      </Field>
    </div>
  );
}
