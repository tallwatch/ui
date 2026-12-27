"use client";

import { buttonVariants } from "@tallwatch/ui/primitives/button";
import Link from "next/link";

export default function OpensAPage() {
  return (
    <Link href="/dialog" className={buttonVariants({ variant: "outline" })}>
      Read about dialogs
    </Link>
  );
}
