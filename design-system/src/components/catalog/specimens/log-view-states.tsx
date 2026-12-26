"use client";

import { ScrollText } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@tallwatch/ui/primitives/empty";
import { LogCell, type LogLevel, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import { LogLoadMore, LogMarker, LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import { type ReactNode, useCallback, useState } from "react";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, responseMs } from "./fixtures";

const CHECKS: Record<LogLevel, { region: string; result: string; ms: string; message: string }> = {
  info: { region: "São Paulo", result: "200", ms: "351 ms", message: "GET https://www.harborpine.example" },
  warning: { region: "Sydney", result: "429", ms: "450 ms", message: "HTTP 429, GET https://www.harborpine.example" },
  error: { region: "Frankfurt", result: "Timeout", ms: "15,000 ms", message: "Timed out, GET https://www.harborpine.example" },
};
const REQUESTS = ["GET /p/linen-apron", "GET /search?q=apron", "GET /", "POST /cart", "GET /p/oak-stool", "GET /returns", "GET /p/wool-throw"];
const START = Date.parse("2026-12-09T14:02:31.418Z");
const PAGE = 4;
const LAST_PAGE = 3;

const LEVELS_CODE = `<LogView label="Check history">
  <LogMarker badge="Live">New checks appear above</LogMarker>
  <LogRow level="warning" active onOpen={open}>
    <LogTime iso={check.at} />
    <LogCell width={10} muted>Sydney</LogCell>
    <LogCell width={8}>429</LogCell>
    <LogCell width={9} align="end" muted>450 ms</LogCell>
    <LogCell>HTTP 429, GET https://www.harborpine.example</LogCell>
  </LogRow>
</LogView>`;

const MORE_CODE = `<LogView label="Server logs">
  {rows}
  <LogLoadMore hasMore={hasNextPage} loading={isFetchingNextPage} onLoadMore={fetchNextPage} />
</LogView>`;

const STATE_CODE = `<LogView label="Server logs" state={isPending ? <LogSkeleton rows={4} /> : undefined}>{rows}</LogView>
<LogView label="Server logs" state={<Empty>...</Empty>} />`;

export function LogViewStateSections({ loading: pending }: { loading: ReactNode }) {
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const loadMore = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setPages((p) => p + 1);
      setLoading(false);
    }, 900);
  }, []);
  return (
    <>
      <SpecimenSection title="Levels and cells" note="The warning row is open. Numbers line up on the right." align="stretch" code={LEVELS_CODE}>
        <LogView label="Every log level" state={pending}>
          <LogMarker badge="Live">New checks appear above</LogMarker>
          {keysOf(CHECKS).map((level, i) => (
            <LogRow key={level} level={level} active={level === "warning"}>
              <LogTime iso={new Date(START - i * 1_340).toISOString()} />
              <LogCell width={10} muted>{CHECKS[level].region}</LogCell>
              <LogCell width={8}>{CHECKS[level].result}</LogCell>
              <LogCell width={9} align="end" muted>{CHECKS[level].ms}</LogCell>
              <LogCell>{CHECKS[level].message}</LogCell>
            </LogRow>
          ))}
        </LogView>
      </SpecimenSection>
      <SpecimenSection title="Loading older lines" note="Scroll to the end to load more. Placeholder rows hold the space until they arrive." align="stretch" code={MORE_CODE}>
        <LogView label="Paged log" state={pending}>
          {Array.from({ length: pages * PAGE }, (_, i) => (
            <LogRow key={i}>
              <LogTime iso={new Date(START - i * 4_000 - responseMs(1_500, i)).toISOString()} />
              <LogCell width={16} muted>shop-web</LogCell>
              <LogCell>{`${REQUESTS[i % REQUESTS.length]} 200 in ${responseMs(90, i)}ms`}</LogCell>
            </LogRow>
          ))}
          <LogLoadMore hasMore={pages < LAST_PAGE} loading={loading} onLoadMore={loadMore} />
        </LogView>
      </SpecimenSection>
      <SpecimenSection title="First load and no lines" note="Either one takes the place of the rows." align="stretch" code={STATE_CODE}>
        <div className="flex flex-col gap-4">
          <LogView label="Loading log" state={<LogSkeleton rows={4} />} />
          <LogView
            label="Empty log"
            state={
              <Empty>
                <EmptyHeader>
                  <EmptyMedia><Icon icon={ScrollText} /></EmptyMedia>
                  <EmptyTitle>No lines match</EmptyTitle>
                  <EmptyDescription>Clear the filter or pick a longer time range.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            }
          />
        </div>
      </SpecimenSection>
    </>
  );
}
