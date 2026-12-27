"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { useEffect, useState } from "react";

// Mounts when the sheet opens, so the request starts then.
function ResponseBody() {
  const [body, setBody] = useState<string | null>(null);

  useEffect(() => {
    // Stands in for your request.
    const timer = setTimeout(
      () => setBody('{ "error": "upstream timed out" }'),
      1500,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="px-4" aria-busy={body === null}>
      {body ? (
        <pre className="font-mono whitespace-pre-wrap">{body}</pre>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="h-4 w-full">
            <Skeleton />
          </div>
          <div className="h-4 w-2/3">
            <Skeleton />
          </div>
        </div>
      )}
    </div>
  );
}

export default function FailedCheck() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Open failed check
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>503 from Singapore</SheetTitle>
          <SheetDescription>Checkout API, 13:58:05</SheetDescription>
        </SheetHeader>
        <ResponseBody />
      </SheetContent>
    </Sheet>
  );
}
