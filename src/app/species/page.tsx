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
import { extractId, getSpecies } from "@/lib/swapi";

type Props = {
  searchParams: Promise<SearchParams>;
};

export default async function SpeciesPage({ searchParams }: Props) {
  const { page, search } = await listSearchParamsCache.parse(searchParams);
  const data = await getSpecies(page, search || undefined);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-sw-yellow">Species</h1>
          <p className="text-sm text-muted-foreground">
            {data.count} species found
          </p>
        </div>
        <SearchForm placeholder="Search species..." />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.results.map((species) => (
          <Link key={species.url} href={routes.speciesDetail({ params: { id: extractId(species.url) } })}>
            <Card className="group h-full transition-colors hover:border-sw-yellow/50 hover:bg-accent">
              <CardHeader>
                <CardTitle className="text-base group-hover:text-sw-yellow transition-colors">
                  {species.name}
                </CardTitle>
                <CardDescription className="space-y-2">
                  <span className="block">
                    {species.classification} &middot; {species.designation}
                  </span>
                  <span className="flex gap-1.5 flex-wrap">
                    <Badge variant="secondary">{species.language}</Badge>
                    <Badge variant="outline">
                      Avg. {species.average_height}cm
                    </Badge>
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
