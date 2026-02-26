"use client";

import { useQueryStates } from "nuqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listSearchParams } from "@/lib/search-params";

type SearchFormProps = {
  placeholder?: string;
};

export function SearchForm({ placeholder = "Search..." }: SearchFormProps) {
  const [{ search }, setParams] = useQueryStates(listSearchParams, {
    shallow: false,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setParams({ search, page: 1 });
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={search}
        onChange={(e) => setParams({ search: e.target.value, page: 1 })}
        placeholder={placeholder}
        className="max-w-sm"
      />
      <Button type="submit" variant="secondary" size="default">
        Search
      </Button>
    </form>
  );
}
