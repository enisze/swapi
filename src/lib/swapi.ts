import { z } from "zod";

const BASE_URL = "https://swapi.py4e.com/api";

const PersonSchema = z.object({
  name: z.string(),
  height: z.string(),
  mass: z.string(),
  hair_color: z.string(),
  skin_color: z.string(),
  eye_color: z.string(),
  birth_year: z.string(),
  gender: z.string(),
  homeworld: z.string(),
  films: z.array(z.string()),
  species: z.array(z.string()),
  vehicles: z.array(z.string()),
  starships: z.array(z.string()),
  url: z.string(),
});

const PlanetSchema = z.object({
  name: z.string(),
  rotation_period: z.string(),
  orbital_period: z.string(),
  diameter: z.string(),
  climate: z.string(),
  gravity: z.string(),
  terrain: z.string(),
  surface_water: z.string(),
  population: z.string(),
  residents: z.array(z.string()),
  films: z.array(z.string()),
  url: z.string(),
});

const StarshipSchema = z.object({
  name: z.string(),
  model: z.string(),
  manufacturer: z.string(),
  cost_in_credits: z.string(),
  length: z.string(),
  max_atmosphering_speed: z.string(),
  crew: z.string(),
  passengers: z.string(),
  cargo_capacity: z.string(),
  consumables: z.string(),
  hyperdrive_rating: z.string(),
  MGLT: z.string(),
  starship_class: z.string(),
  pilots: z.array(z.string()),
  films: z.array(z.string()),
  url: z.string(),
});

const FilmSchema = z.object({
  title: z.string(),
  episode_id: z.number(),
  opening_crawl: z.string(),
  director: z.string(),
  producer: z.string(),
  release_date: z.string(),
  characters: z.array(z.string()),
  planets: z.array(z.string()),
  starships: z.array(z.string()),
  vehicles: z.array(z.string()),
  species: z.array(z.string()),
  url: z.string(),
});

const SpeciesSchema = z.object({
  name: z.string(),
  classification: z.string(),
  designation: z.string(),
  average_height: z.string(),
  skin_colors: z.string(),
  hair_colors: z.string(),
  eye_colors: z.string(),
  average_lifespan: z.string(),
  homeworld: z.string().nullable(),
  language: z.string(),
  people: z.array(z.string()),
  films: z.array(z.string()),
  url: z.string(),
});

const VehicleSchema = z.object({
  name: z.string(),
  model: z.string(),
  manufacturer: z.string(),
  cost_in_credits: z.string(),
  length: z.string(),
  max_atmosphering_speed: z.string(),
  crew: z.string(),
  passengers: z.string(),
  cargo_capacity: z.string(),
  consumables: z.string(),
  vehicle_class: z.string(),
  pilots: z.array(z.string()),
  films: z.array(z.string()),
  url: z.string(),
});

function SwapiListResponseSchema<T extends z.ZodType>(itemSchema: T) {
  return z.object({
    count: z.number(),
    next: z.string().nullable(),
    previous: z.string().nullable(),
    results: z.array(itemSchema),
  });
}

export type Person = z.infer<typeof PersonSchema>;
export type Planet = z.infer<typeof PlanetSchema>;
export type Starship = z.infer<typeof StarshipSchema>;
export type Film = z.infer<typeof FilmSchema>;
export type Species = z.infer<typeof SpeciesSchema>;
export type Vehicle = z.infer<typeof VehicleSchema>;
export type SwapiListResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export function extractId(url: string): string {
  const parts = url.replace(/\/$/, "").split("/");
  return parts[parts.length - 1];
}

async function fetchJson<T>(url: string, schema: z.ZodType<T>): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const data = await res.json();
  return schema.parse(data);
}

export function getPeople(page = 1, search?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return fetchJson(
    `${BASE_URL}/people/?${params}`,
    SwapiListResponseSchema(PersonSchema),
  );
}

export function getPerson(id: string) {
  return fetchJson(`${BASE_URL}/people/${id}/`, PersonSchema);
}

export function getPlanets(page = 1, search?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return fetchJson(
    `${BASE_URL}/planets/?${params}`,
    SwapiListResponseSchema(PlanetSchema),
  );
}

export function getPlanet(id: string) {
  return fetchJson(`${BASE_URL}/planets/${id}/`, PlanetSchema);
}

export function getStarships(page = 1, search?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return fetchJson(
    `${BASE_URL}/starships/?${params}`,
    SwapiListResponseSchema(StarshipSchema),
  );
}

export function getStarship(id: string) {
  return fetchJson(`${BASE_URL}/starships/${id}/`, StarshipSchema);
}

export function getFilms() {
  return fetchJson(
    `${BASE_URL}/films/`,
    SwapiListResponseSchema(FilmSchema),
  );
}

export function getFilm(id: string) {
  return fetchJson(`${BASE_URL}/films/${id}/`, FilmSchema);
}

export function getSpecies(page = 1, search?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return fetchJson(
    `${BASE_URL}/species/?${params}`,
    SwapiListResponseSchema(SpeciesSchema),
  );
}

export function getOneSpecies(id: string) {
  return fetchJson(`${BASE_URL}/species/${id}/`, SpeciesSchema);
}

export function getVehicles(page = 1, search?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return fetchJson(
    `${BASE_URL}/vehicles/?${params}`,
    SwapiListResponseSchema(VehicleSchema),
  );
}

export function getVehicle(id: string) {
  return fetchJson(`${BASE_URL}/vehicles/${id}/`, VehicleSchema);
}
