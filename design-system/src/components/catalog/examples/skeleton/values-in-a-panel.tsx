"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { useState } from "react";

const FIGURES = [
  { label: "Uptime", value: "99.98%" },
  { label: "Response", value: "182 ms" },
  { label: "Incidents", value: "1" },
];

export default function MonitorFigures() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full" aria-busy={loading}>
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle>Storefront, last 30 days</PanelTitle>
            </PanelHeading>
          </PanelHeader>
          <PanelContent>
            <dl className="grid grid-cols-3 gap-4">
              {FIGURES.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-1 h-7 text-lg/7 font-semibold">
                    {loading ? (
                      <div className="h-full w-20 max-w-full">
                        <Skeleton />
                      </div>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </PanelContent>
        </Panel>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setLoading(!loading)}
      >
        {loading ? "Show the data" : "Show it loading"}
      </Button>
      <p role="status" className="sr-only">
        {loading ? "Loading figures" : "Figures loaded"}
      </p>
    </div>
  );
}
