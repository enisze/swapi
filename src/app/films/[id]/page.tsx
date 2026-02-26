import Link from "next/link";
import { DetailField } from "@/components/detail-field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { routes } from "@/lib/navigation";

import {
  extractId,
  getFilm,
  getPerson,
  getPlanet,
  getStarship,
} from "@/lib/swapi";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function FilmPage({ params }: Props) {
  const { id } = await params;
  const film = await getFilm(id);

  const [characters, planets, starships] = await Promise.all([
    Promise.all(
      film.characters.slice(0, 12).map((url) => getPerson(extractId(url))),
    ),
    Promise.all(film.planets.map((url) => getPlanet(extractId(url)))),
    Promise.all(
      film.starships.slice(0, 10).map((url) => getStarship(extractId(url))),
    ),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={routes.films()}
          className="text-sm text-muted-foreground hover:text-sw-yellow transition-colors"
        >
          &larr; Back to Films
        </Link>
        <p className="mt-2 text-xs font-medium uppercase tracking-wider text-sw-blue">
          Episode {film.episode_id}
        </p>
        <h1 className="text-3xl font-bold text-sw-yellow">{film.title}</h1>
      </div>

      <Card>
        <CardContent className="pt-6">
          <p className="whitespace-pre-line text-sm italic text-muted-foreground leading-relaxed">
            {film.opening_crawl}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4">
              <DetailField label="Director" value={film.director} />
              <DetailField label="Producer" value={film.producer} />
              <DetailField label="Release Date" value={film.release_date} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Characters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {characters.map((c) => (
                <Link key={c.url} href={routes.person({ params: { id: extractId(c.url) } })}>
                  <Badge
                    variant="outline"
                    className="hover:bg-sw-yellow/20 transition-colors"
                  >
                    {c.name}
                  </Badge>
                </Link>
              ))}
              {film.characters.length > 12 && (
                <span className="self-center text-xs text-muted-foreground">
                  +{film.characters.length - 12} more
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Planets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {planets.map((p) => (
                <Link key={p.url} href={routes.planet({ params: { id: extractId(p.url) } })}>
                  <Badge
                    variant="secondary"
                    className="hover:bg-sw-yellow/20 transition-colors"
                  >
                    {p.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sw-blue">Starships</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {starships.map((s) => (
                <Link key={s.url} href={routes.starship({ params: { id: extractId(s.url) } })}>
                  <Badge
                    variant="outline"
                    className="hover:bg-sw-yellow/20 transition-colors"
                  >
                    {s.name}
                  </Badge>
                </Link>
              ))}
              {film.starships.length > 10 && (
                <span className="self-center text-xs text-muted-foreground">
                  +{film.starships.length - 10} more
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
