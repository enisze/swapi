import Link from "next/link";
import { DetailField } from "@/components/detail-field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { routes } from "@/lib/navigation";
import { extractId, getFilm, getPerson, getVehicle } from "@/lib/swapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function VehiclePage({ params }: Props) {
  const { id } = await params;
  const vehicle = await getVehicle(id);

  const [films, pilots] = await Promise.all([
    Promise.all(vehicle.films.map((url) => getFilm(extractId(url)))),
    Promise.all(vehicle.pilots.map((url) => getPerson(extractId(url)))),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={routes.vehicles()}
          className="text-sm text-muted-foreground hover:text-sw-yellow transition-colors"
        >
          &larr; Back to Vehicles
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-sw-yellow">
          {vehicle.name}
        </h1>
        <p className="text-muted-foreground">{vehicle.model}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <DetailField label="Class" value={vehicle.vehicle_class} />
              <DetailField label="Manufacturer" value={vehicle.manufacturer} />
              <DetailField
                label="Cost"
                value={`${vehicle.cost_in_credits} credits`}
              />
              <DetailField label="Length" value={`${vehicle.length}m`} />
              <DetailField
                label="Max Speed"
                value={vehicle.max_atmosphering_speed}
              />
              <DetailField label="Crew" value={vehicle.crew} />
              <DetailField label="Passengers" value={vehicle.passengers} />
              <DetailField
                label="Cargo Capacity"
                value={`${vehicle.cargo_capacity} kg`}
              />
              <DetailField label="Consumables" value={vehicle.consumables} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Connections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Films
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {films
                  .sort((a, b) => a.episode_id - b.episode_id)
                  .map((film) => (
                    <Link key={film.url} href={routes.film({ params: { id: extractId(film.url) } })}>
                      <Badge
                        variant="secondary"
                        className="hover:bg-sw-yellow/20 transition-colors"
                      >
                        Ep. {film.episode_id}: {film.title}
                      </Badge>
                    </Link>
                  ))}
              </dd>
            </div>
            <Separator />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Known Pilots
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {pilots.length > 0 ? (
                  pilots.map((p) => (
                    <Link key={p.url} href={routes.person({ params: { id: extractId(p.url) } })}>
                      <Badge
                        variant="outline"
                        className="hover:bg-sw-yellow/20 transition-colors"
                      >
                        {p.name}
                      </Badge>
                    </Link>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">
                    No known pilots
                  </span>
                )}
              </dd>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
