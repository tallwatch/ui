"use client";

import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { Item, ItemGroup, ItemTitle } from "@tallwatch/ui/primitives/item";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { useState } from "react";

const KEYS = Array.from({ length: 12 }, (_, i) => `Deploy key ${i + 1}`);

export default function ApiKeyPages() {
  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(1);
  const start = (page - 1) * pageSize;
  const keys = KEYS.slice(start, start + pageSize);

  return (
    <div className="w-full max-w-lg">
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>API keys</PanelTitle>
          </PanelHeading>
        </PanelHeader>
        <PanelContent padding="none">
          <ItemGroup>
            {keys.map((name) => (
              <Item key={name} size="sm">
                <ItemTitle>{name}</ItemTitle>
              </Item>
            ))}
          </ItemGroup>
        </PanelContent>
        <CursorPagination
          page={page}
          count={keys.length}
          pageSize={pageSize}
          total={KEYS.length}
          noun="keys"
          hasPrev={page > 1}
          hasNext={start + pageSize < KEYS.length}
          isFetching={false}
          onPrev={() => setPage(page - 1)}
          onNext={() => setPage(page + 1)}
          pageSizeOptions={[3, 6, 12]}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </Panel>
    </div>
  );
}
