import Link from "next/link";
import { DetailField } from "@/components/detail-field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { routes } from "@/lib/navigation";
import { extractId, getFilm, getPerson, getStarship } from "@/lib/swapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function StarshipPage({ params }: Props) {
  const { id } = await params;
  const ship = await getStarship(id);

  const [films, pilots] = await Promise.all([
    Promise.all(ship.films.map((url) => getFilm(extractId(url)))),
    Promise.all(ship.pilots.map((url) => getPerson(extractId(url)))),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={routes.starships()}
          className="text-sm text-muted-foreground hover:text-sw-yellow transition-colors"
        >
          &larr; Back to Starships
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-sw-yellow">{ship.name}</h1>
        <p className="text-muted-foreground">{ship.model}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <DetailField label="Class" value={ship.starship_class} />
              <DetailField label="Manufacturer" value={ship.manufacturer} />
              <DetailField
                label="Cost"
                value={`${ship.cost_in_credits} credits`}
              />
              <DetailField label="Length" value={`${ship.length}m`} />
              <DetailField
                label="Max Speed"
                value={ship.max_atmosphering_speed}
              />
              <DetailField
                label="Hyperdrive Rating"
                value={ship.hyperdrive_rating}
              />
              <DetailField label="MGLT" value={ship.MGLT} />
              <DetailField label="Crew" value={ship.crew} />
              <DetailField label="Passengers" value={ship.passengers} />
              <DetailField
                label="Cargo Capacity"
                value={`${ship.cargo_capacity} kg`}
              />
              <DetailField label="Consumables" value={ship.consumables} />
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
