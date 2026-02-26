"use client";

import { useQueryStates } from "nuqs";
import { Button } from "@/components/ui/button";
import { listSearchParams } from "@/lib/search-params";

type PaginationProps = {
  hasNext: boolean;
  hasPrev: boolean;
};

export function Pagination({ hasNext, hasPrev }: PaginationProps) {
  const [{ page }, setParams] = useQueryStates(listSearchParams, {
    shallow: false,
  });

  return (
    <div className="flex items-center justify-center gap-4 pt-8">
      <Button
        variant="outline"
        size="sm"
        disabled={!hasPrev}
        onClick={() => setParams({ page: page - 1 })}
      >
        Previous
      </Button>
      <span className="text-sm text-muted-foreground">Page {page}</span>
      <Button
        variant="outline"
        size="sm"
        disabled={!hasNext}
        onClick={() => setParams({ page: page + 1 })}
      >
        Next
      </Button>
    </div>
  );
}
