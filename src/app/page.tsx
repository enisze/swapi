import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { routes } from "@/lib/navigation";
import { extractId, getFilms } from "@/lib/swapi";

const categories = [
  {
    title: "Characters",
    description: "Heroes, villains, and everyone in between",
    href: routes.people(),
    icon: "👤",
  },
  {
    title: "Planets",
    description: "Worlds across the galaxy",
    href: routes.planets(),
    icon: "🪐",
  },
  {
    title: "Starships",
    description: "Vessels that travel the stars",
    href: routes.starships(),
    icon: "🚀",
  },
  {
    title: "Films",
    description: "The saga episodes",
    href: routes.films(),
    icon: "🎬",
  },
  {
    title: "Species",
    description: "Beings of every kind",
    href: routes.species(),
    icon: "👽",
  },
  {
    title: "Vehicles",
    description: "Ground and atmospheric craft",
    href: routes.vehicles(),
    icon: "🏎️",
  },
];

export default async function Home() {
  const films = await getFilms();
  const sortedFilms = films.results.sort((a, b) => a.episode_id - b.episode_id);

  return (
    <div className="space-y-12">
      <section className="py-12 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-widest text-sw-yellow">
          STAR WARS
        </h1>
        <p className="text-lg text-muted-foreground">
          A long time ago in a galaxy far, far away....
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Explore the complete Star Wars universe powered by SWAPI
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-sw-yellow">
          Explore the Galaxy
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat.href} href={cat.href}>
              <Card className="group h-full transition-colors hover:border-sw-yellow/50 hover:bg-accent">
                <CardHeader>
                  <div className="mb-2 text-3xl">{cat.icon}</div>
                  <CardTitle className="text-lg group-hover:text-sw-yellow transition-colors">
                    {cat.title}
                  </CardTitle>
                  <CardDescription>{cat.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-sw-yellow">The Saga</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedFilms.map((film) => (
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
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
