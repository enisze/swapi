import Link from "next/link";
import { DetailField } from "@/components/detail-field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { routes } from "@/lib/navigation";
import { extractId, getFilm, getPerson, getPlanet } from "@/lib/swapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PersonPage({ params }: Props) {
  const { id } = await params;
  const person = await getPerson(id);

  const [homeworld, films] = await Promise.all([
    getPlanet(extractId(person.homeworld)),
    Promise.all(person.films.map((url) => getFilm(extractId(url)))),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={routes.people()}
          className="text-sm text-muted-foreground hover:text-sw-yellow transition-colors"
        >
          &larr; Back to Characters
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-sw-yellow">
          {person.name}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Physical Attributes</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <DetailField label="Height" value={`${person.height} cm`} />
              <DetailField label="Mass" value={`${person.mass} kg`} />
              <DetailField label="Hair Color" value={person.hair_color} />
              <DetailField label="Skin Color" value={person.skin_color} />
              <DetailField label="Eye Color" value={person.eye_color} />
              <DetailField label="Gender" value={person.gender} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Background</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <DetailField label="Birth Year" value={person.birth_year} />
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Homeworld
              </dt>
              <dd className="mt-1">
                <Link
                  href={routes.planet({ params: { id: extractId(person.homeworld) } })}
                  className="text-sm text-sw-yellow hover:underline"
                >
                  {homeworld.name}
                </Link>
              </dd>
            </div>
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
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Starships
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {person.starships.length > 0 ? (
                  person.starships.map((url) => (
                    <Link key={url} href={routes.starship({ params: { id: extractId(url) } })}>
                      <Badge
                        variant="outline"
                        className="hover:bg-sw-yellow/20 transition-colors"
                      >
                        Starship #{extractId(url)}
                      </Badge>
                    </Link>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">None</span>
                )}
              </dd>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
