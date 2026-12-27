"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@tallwatch/ui/primitives/breadcrumb";
import { Button } from "@tallwatch/ui/primitives/button";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NameLoading() {
  const [name, setName] = useState("");

  useEffect(() => {
    if (name) return;
    const timer = setTimeout(() => setName("Order queue worker"), 2000);
    return () => clearTimeout(timer);
  }, [name]);

  return (
    <div className="flex flex-col items-center gap-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="#monitors" />}>
              Monitors
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {name || (
                <>
                  <span className="sr-only">Loading</span>
                  <span className="block h-4 w-32">
                    <Skeleton />
                  </span>
                </>
              )}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Button variant="outline" size="sm" onClick={() => setName("")}>
        Load again
      </Button>
    </div>
  );
}
