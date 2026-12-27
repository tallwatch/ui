"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";
import { toast } from "sonner";

export default function SignIn() {
  const [email, setEmail] = useState("");

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        toast.success(`Sign-in link sent to ${email}`);
      }}
    >
      <FieldGroup>
        <Button
          variant="outline"
          width="full"
          onClick={() => toast("Opening GitHub")}
        >
          Continue with GitHub
        </Button>
        <FieldSeparator>or</FieldSeparator>
        <Field>
          <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
          <Input
            id="sign-in-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <FieldDescription>We send you a link to sign in.</FieldDescription>
        </Field>
        <Button type="submit" width="full">
          Continue with email
        </Button>
      </FieldGroup>
    </form>
  );
}
