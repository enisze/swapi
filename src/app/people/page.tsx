import Link from "next/link";
import type { SearchParams } from "nuqs/server";
import { Pagination } from "@/components/pagination";
import { SearchForm } from "@/components/search-form";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { routes } from "@/lib/navigation";
import { listSearchParamsCache } from "@/lib/search-params";
import { extractId, getPeople } from "@/lib/swapi";

type Props = {
  searchParams: Promise<SearchParams>;
};

export default async function PeoplePage({ searchParams }: Props) {
  const { page, search } = await listSearchParamsCache.parse(searchParams);
  const data = await getPeople(page, search || undefined);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-sw-yellow">Characters</h1>
          <p className="text-sm text-muted-foreground">
            {data.count} characters found
          </p>
        </div>
        <SearchForm placeholder="Search characters..." />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.results.map((person) => (
          <Link key={person.url} href={routes.person({ params: { id: extractId(person.url) } })}>
            <Card className="group h-full transition-colors hover:border-sw-yellow/50 hover:bg-accent">
              <CardHeader>
                <CardTitle className="text-base group-hover:text-sw-yellow transition-colors">
                  {person.name}
                </CardTitle>
                <CardDescription className="space-y-2">
                  <span className="block">
                    Born {person.birth_year} &middot; {person.gender}
                  </span>
                  <span className="flex gap-1.5 flex-wrap">
                    <Badge variant="secondary">{person.height}cm</Badge>
                    <Badge variant="secondary">{person.mass}kg</Badge>
                    <Badge variant="outline">{person.eye_color} eyes</Badge>
                  </span>
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Pagination hasNext={!!data.next} hasPrev={!!data.previous} />
    </div>
  );
}
