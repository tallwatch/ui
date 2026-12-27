"use client";

import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { useState } from "react";
import { Playground } from "../playground";

const CONTROLS = {
  total: [true, false],
  pageSizeOptions: [false, true],
  isFetching: [false, true],
} as const;

const CHECKS = 48;
const SIZES = [10, 20, 50];

type Values = { total: boolean; pageSizeOptions: boolean; isFetching: boolean };

const code = (_: string, { total, pageSizeOptions, isFetching }: Values) => `import {
  CursorPagination,
} from "@tallwatch/ui/primitives/cursor-pagination";
import { useState } from "react";

const checks = ${CHECKS};
const [page, setPage] = useState(1);
${pageSizeOptions ? "const [pageSize, setPageSize] = useState(10);" : "const pageSize = 10;"}
const start = (page - 1) * pageSize;

<CursorPagination
  page={page}
  count={Math.min(pageSize, checks - start)}
  pageSize={pageSize}${total ? "\n  total={checks}" : ""}
  noun="checks"
  hasPrev={page > 1}
  hasNext={start + pageSize < checks}
  isFetching={${isFetching}}
  onPrev={() => setPage(page - 1)}
  onNext={() => setPage(page + 1)}${
    pageSizeOptions
      ? `
  pageSizeOptions={[${SIZES.join(", ")}]}
  onPageSizeChange={(size) => {
    setPageSize(size);
    setPage(1);
  }}`
      : ""
  }
/>`;

export default function CursorPaginationPlayground() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const start = (page - 1) * pageSize;
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ total, pageSizeOptions, isFetching }) => (
        <div className="w-full max-w-lg">
          <CursorPagination
            page={page}
            count={Math.min(pageSize, CHECKS - start)}
            pageSize={pageSize}
            total={total ? CHECKS : undefined}
            noun="checks"
            hasPrev={page > 1}
            hasNext={start + pageSize < CHECKS}
            isFetching={isFetching}
            onPrev={() => setPage(page - 1)}
            onNext={() => setPage(page + 1)}
            pageSizeOptions={pageSizeOptions ? SIZES : undefined}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </div>
      )}
    </Playground>
  );
}
