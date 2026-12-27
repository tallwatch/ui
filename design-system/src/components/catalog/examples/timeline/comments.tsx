"use client";

import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { Button } from "@tallwatch/ui/primitives/button";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import {
  Timeline,
  TimelineList,
  TimelineRow,
} from "@tallwatch/ui/primitives/timeline";
import { type FormEvent, useState } from "react";

const FIRST = [
  {
    id: 1,
    author: "Priya Nair",
    time: "14:07",
    text: "The 14:01 deploy removed the inventory address. Rolling it back.",
  },
  {
    id: 2,
    author: "Alex Morgan",
    time: "14:12",
    text: "Rollback is live. Orders are going through again.",
  },
];

export default function IncidentComments() {
  const [comments, setComments] = useState(FIRST);
  const [draft, setDraft] = useState("");

  const send = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const id = comments.length + 1;
    setComments([
      ...comments,
      { id, author: "Jonas Weber", time: "Just now", text },
    ]);
    setDraft("");
  };

  return (
    <div className="flex w-full flex-col gap-5">
      <Timeline>
        <TimelineList>
          {comments.map(({ id, author, time, text }) => (
            <TimelineRow
              key={id}
              marker={
                <Avatar size="sm">
                  <AvatarFallback>{author}</AvatarFallback>
                </Avatar>
              }
            >
              <div className="flex items-baseline gap-3 pt-0.5 text-sm">
                <span className="truncate font-medium">{author}</span>
                <span className="ms-auto text-xs text-muted-foreground">
                  {time}
                </span>
              </div>
              <p className="mt-1 text-sm text-pretty">{text}</p>
            </TimelineRow>
          ))}
        </TimelineList>
      </Timeline>
      <form onSubmit={send} className="flex flex-col items-end gap-2">
        <Textarea
          aria-label="Comment"
          placeholder="Add a comment"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" size="sm">
          Comment
        </Button>
      </form>
    </div>
  );
}
