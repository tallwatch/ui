"use client";

import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import { type FormEvent, useState } from "react";

// Stands in for your request.
const post = (_text: string) =>
  new Promise((resolve) => setTimeout(resolve, 1200));

export default function CommentBox() {
  const [text, setText] = useState("Rolled back. Watching it for an hour.");
  const [state, setState] = useState<"idle" | "pending" | "success">("idle");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setState("pending");
    await post(text);
    setText("");
    setState("success");
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full max-w-md flex-col items-end gap-3"
    >
      <Textarea
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onChange={(e) => setText(e.target.value)}
        readOnly={state === "pending"}
        maxLength={10_000}
      />
      <ActionButton
        type="submit"
        state={state}
        disabled={!text.trim()}
        pendingLabel="Posting"
        successLabel="Posted"
        errorLabel="Try again"
      >
        Post
      </ActionButton>
    </form>
  );
}
