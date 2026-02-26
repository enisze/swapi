import Link from "next/link";
import { DetailField } from "@/components/detail-field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { routes } from "@/lib/navigation";
import {
  extractId,
  getFilm,
  getOneSpecies,
  getPerson,
  getPlanet,
} from "@/lib/swapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function SpeciesDetailPage({ params }: Props) {
  const { id } = await params;
  const species = await getOneSpecies(id);

  const [films, people, homeworld] = await Promise.all([
    Promise.all(species.films.map((url) => getFilm(extractId(url)))),
    Promise.all(
      species.people.slice(0, 10).map((url) => getPerson(extractId(url))),
    ),
    species.homeworld ? getPlanet(extractId(species.homeworld)) : null,
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={routes.species()}
          className="text-sm text-muted-foreground hover:text-sw-yellow transition-colors"
        >
          &larr; Back to Species
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-sw-yellow">
          {species.name}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Biology</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <DetailField
                label="Classification"
                value={species.classification}
              />
              <DetailField label="Designation" value={species.designation} />
              <DetailField
                label="Avg. Height"
                value={`${species.average_height} cm`}
              />
              <DetailField
                label="Avg. Lifespan"
                value={`${species.average_lifespan} years`}
              />
              <DetailField label="Skin Colors" value={species.skin_colors} />
              <DetailField label="Hair Colors" value={species.hair_colors} />
              <DetailField label="Eye Colors" value={species.eye_colors} />
              <DetailField label="Language" value={species.language} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Connections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {homeworld && (
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Homeworld
                </dt>
                <dd className="mt-1">
                  <Link
                    href={routes.planet({ params: { id: extractId(species.homeworld as string) } })}
                    className="text-sm text-sw-yellow hover:underline"
                  >
                    {homeworld.name}
                  </Link>
                </dd>
              </div>
            )}
            <Separator />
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
                Known Members
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {people.length > 0 ? (
                  people.map((p) => (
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
                    No known members
                  </span>
                )}
                {species.people.length > 10 && (
                  <span className="self-center text-xs text-muted-foreground">
                    +{species.people.length - 10} more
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
