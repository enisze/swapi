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
import { extractId, getVehicles } from "@/lib/swapi";

type Props = {
  searchParams: Promise<SearchParams>;
};

export default async function VehiclesPage({ searchParams }: Props) {
  const { page, search } = await listSearchParamsCache.parse(searchParams);
  const data = await getVehicles(page, search || undefined);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-sw-yellow">Vehicles</h1>
          <p className="text-sm text-muted-foreground">
            {data.count} vehicles found
          </p>
        </div>
        <SearchForm placeholder="Search vehicles..." />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.results.map((vehicle) => (
          <Link key={vehicle.url} href={routes.vehicle({ params: { id: extractId(vehicle.url) } })}>
            <Card className="group h-full transition-colors hover:border-sw-yellow/50 hover:bg-accent">
              <CardHeader>
                <CardTitle className="text-base group-hover:text-sw-yellow transition-colors">
                  {vehicle.name}
                </CardTitle>
                <CardDescription className="space-y-2">
                  <span className="block">{vehicle.manufacturer}</span>
                  <span className="flex gap-1.5 flex-wrap">
                    <Badge variant="secondary">{vehicle.vehicle_class}</Badge>
                    <Badge variant="outline">Crew: {vehicle.crew}</Badge>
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
