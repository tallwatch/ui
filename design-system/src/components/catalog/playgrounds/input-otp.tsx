"use client";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@tallwatch/ui/primitives/input-otp";
import { useState } from "react";
import { Playground } from "../playground";

const CONTROLS = { "aria-invalid": [false, true], disabled: [false, true] } as const;

const code = (props: string) => `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@tallwatch/ui/primitives/input-otp";

<InputOTP${props}
  aria-label="Code"
  maxLength={6}
  value={code}
  onChange={setCode}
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
</InputOTP>`;

export default function InputOtpPlayground() {
  const [digits, setDigits] = useState("1234");
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="w-full max-w-sm">
          <InputOTP {...props} aria-label="Code" maxLength={6} value={digits} onChange={setDigits}>
            {[0, 3].map((start) => (
              <InputOTPGroup key={start}>
                {[start, start + 1, start + 2].map((index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            ))}
          </InputOTP>
        </div>
      )}
    </Playground>
  );
}
