"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@tallwatch/ui/primitives/avatar";

type Person = { name: string; email: string; photo?: string };

const PEOPLE: Person[] = [
  { name: "Alex Morgan", email: "alex@harborpine.example" },
  { name: "Priya Nair", email: "priya@harborpine.example" },
  { name: "Jonas Weber", email: "jonas@harborpine.example" },
];

export default function Members() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-4 text-sm">
      {PEOPLE.map(({ name, email, photo }) => (
        <li key={email} className="flex items-center gap-3">
          <Avatar>
            {photo ? <AvatarImage src={photo} alt="" /> : null}
            <AvatarFallback>{name}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-medium">{name}</p>
            <p className="truncate text-muted-foreground">{email}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
