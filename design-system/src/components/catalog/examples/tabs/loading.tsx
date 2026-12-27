"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tallwatch/ui/primitives/tabs";
import { useEffect, useState } from "react";

export default function TabsLoading() {
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList aria-label="Storefront">
          <TabsTrigger value="overview" disabled={loading}>
            Overview
          </TabsTrigger>
          <TabsTrigger value="incidents" disabled={loading}>
            Incidents
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          {loading ? (
            <div className="h-5 w-48">
              <Skeleton />
            </div>
          ) : (
            "Up for the last 30 days."
          )}
        </TabsContent>
        <TabsContent value="incidents">No incidents this month.</TabsContent>
      </Tabs>
      <div>
        <Button variant="outline" size="sm" onClick={() => setLoading(true)}>
          Load again
        </Button>
      </div>
    </div>
  );
}
