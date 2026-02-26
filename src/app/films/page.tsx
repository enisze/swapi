import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { routes } from "@/lib/navigation";
import { extractId, getFilms } from "@/lib/swapi";

export default async function FilmsPage() {
  const data = await getFilms();
  const films = data.results.sort((a, b) => a.episode_id - b.episode_id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-sw-yellow">Films</h1>
        <p className="text-sm text-muted-foreground">{data.count} films</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((film) => (
          <Link key={film.url} href={routes.film({ params: { id: extractId(film.url) } })}>
            <Card className="group h-full transition-colors hover:border-sw-yellow/50 hover:bg-accent">
              <CardHeader>
                <p className="text-xs font-medium uppercase tracking-wider text-sw-blue">
                  Episode {film.episode_id}
                </p>
                <CardTitle className="text-lg group-hover:text-sw-yellow transition-colors">
                  {film.title}
                </CardTitle>
                <CardDescription>
                  Directed by {film.director} &middot; {film.release_date}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-xs text-muted-foreground italic">
                  {film.opening_crawl.replace(/\r\n/g, " ")}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
