"use client";

import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const TOTAL = 47;
const SIZE = 20;
const noop = () => {};

const TOTAL_CODE = `import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";

<CursorPagination
  page={page}
  count={rows.length}
  pageSize={20}
  total={total}
  noun="checks"
  hasPrev={page > 1}
  hasNext={hasNext}
  isFetching={isFetching}
  onPrev={prev}
  onNext={next}
/>`;

const UNKNOWN_CODE = `<CursorPagination page={3} count={20} pageSize={20} noun="alerts" hasPrev hasNext {...rest} />
<CursorPagination page={4} count={7} pageSize={20} noun="alerts" hasPrev hasNext={false} {...rest} />`;

export default function CursorPaginationSpecimen() {
  const [page, setPage] = useState(1);
  const [fetching, setFetching] = useState(false);
  const step = (delta: number) => {
    setFetching(true);
    setTimeout(() => {
      setPage((p) => p + delta);
      setFetching(false);
    }, 500);
  };
  return (
    <>
      <SpecimenSection title="Known total" note="Step through 47 checks, 20 at a time." align="stretch" code={TOTAL_CODE}>
        <CursorPagination
          page={page}
          count={Math.min(SIZE, TOTAL - (page - 1) * SIZE)}
          pageSize={SIZE}
          total={TOTAL}
          noun="checks"
          hasPrev={page > 1}
          hasNext={page * SIZE < TOTAL}
          isFetching={fetching}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      </SpecimenSection>
      <SpecimenSection title="Unknown total" note="The label names the items instead. The second one is the last page." align="stretch" code={UNKNOWN_CODE}>
        <div className="flex flex-col gap-5">
          <CursorPagination page={3} count={20} pageSize={SIZE} noun="alerts" hasPrev hasNext isFetching={false} onPrev={noop} onNext={noop} />
          <CursorPagination page={4} count={7} pageSize={SIZE} noun="alerts" hasPrev hasNext={false} isFetching={false} onPrev={noop} onNext={noop} />
        </div>
      </SpecimenSection>
    </>
  );
}
