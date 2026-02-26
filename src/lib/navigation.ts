type SearchParams = Record<string, string | number | undefined>;

function withSearchParams(path: string, searchParams?: SearchParams): string {
  if (!searchParams) return path;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (value !== undefined) params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

type ListOpts = { searchParams?: SearchParams };
type DetailOpts = { params: { id: string }; searchParams?: SearchParams };

export const routes = {
  home: (opts?: ListOpts) => withSearchParams("/", opts?.searchParams),

  people: (opts?: ListOpts) => withSearchParams("/people", opts?.searchParams),
  person: (opts: DetailOpts) =>
    withSearchParams(`/people/${opts.params.id}`, opts.searchParams),

  films: (opts?: ListOpts) => withSearchParams("/films", opts?.searchParams),
  film: (opts: DetailOpts) =>
    withSearchParams(`/films/${opts.params.id}`, opts.searchParams),

  planets: (opts?: ListOpts) =>
    withSearchParams("/planets", opts?.searchParams),
  planet: (opts: DetailOpts) =>
    withSearchParams(`/planets/${opts.params.id}`, opts.searchParams),

  starships: (opts?: ListOpts) =>
    withSearchParams("/starships", opts?.searchParams),
  starship: (opts: DetailOpts) =>
    withSearchParams(`/starships/${opts.params.id}`, opts.searchParams),

  species: (opts?: ListOpts) =>
    withSearchParams("/species", opts?.searchParams),
  speciesDetail: (opts: DetailOpts) =>
    withSearchParams(`/species/${opts.params.id}`, opts.searchParams),

  vehicles: (opts?: ListOpts) =>
    withSearchParams("/vehicles", opts?.searchParams),
  vehicle: (opts: DetailOpts) =>
    withSearchParams(`/vehicles/${opts.params.id}`, opts.searchParams),
};
