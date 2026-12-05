import type { CatalogFilters, ExternalSources, Film, FilmRelationsList, FilmsList, FiltersId, Images, Person, Seasons, Staff, Videos } from "../types"

const BASE_URL = 'https://movies-proxy-daryatash.netlify.app/.netlify/functions/kinopoisk'

async function fetchJson<T>(url: string): Promise<T> {
  const result = await fetch(url)
  if (!result.ok) {
    if (result.status === 401 || result.status === 403) throw new Error('Нет доступа к API')
    if (result.status === 429) throw new Error('Слишком много запросов, попробуйте позже')
    if (result.status >= 500) throw new Error('Сервер API временно недоступен')
    throw new Error(`Ошибка запроса: ${result.status}`)
  }
  const json = await result.json()
  return json as Promise<T>
}

export async function getFilms(filters: CatalogFilters = {}): Promise<FilmsList> {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined) params.set(key, String(value))
  }

  const query = params.toString()
  return fetchJson<FilmsList>(`${BASE_URL}/api/v2.2/films${query ? `?${query}` : ''}`)
}

export async function getCollectionFilms(type: string, page: number): Promise<FilmsList> {
  return fetchJson<FilmsList>(`${BASE_URL}/api/v2.2/films/collections?type=${type}&page=${page}`)
}

export async function getFilmById(id: string): Promise<Film> {
  return fetchJson<Film>(`${BASE_URL}/api/v2.2/films/${id}`)
}

export async function getFilmRelations(id: string): Promise<FilmRelationsList> {
  return fetchJson<FilmRelationsList>(`${BASE_URL}/api/v2.2/films/${id}/relations`)
}

export async function getFilmSimilars(id: string): Promise<FilmRelationsList> {
  return fetchJson<FilmRelationsList>(`${BASE_URL}/api/v2.2/films/${id}/similars`)
}

export async function getFilters(): Promise<FiltersId> {
  return fetchJson<FiltersId>(`${BASE_URL}/api/v2.2/films/filters`)
}

export async function getVideos(id: string): Promise<Videos> {
  return fetchJson<Videos>(`${BASE_URL}/api/v2.2/films/${id}/videos`)
}

export async function getStaff(id: string): Promise<Staff[]> {
  return fetchJson<Staff[]>(`${BASE_URL}/api/v1/staff?filmId=${id}`)
}

export async function getImages(id: string, type: string, page: string): Promise<Images> {
  return fetchJson<Images>(`${BASE_URL}/api/v2.2/films/${id}/images?type=${type}&page=${page}`)
}

export async function getSeasons(id: string): Promise<Seasons> {
  return fetchJson<Seasons>(`${BASE_URL}/api/v2.2/films/${id}/seasons`)
}

export async function getExternalSources(id: string): Promise<ExternalSources> {
  return fetchJson<ExternalSources>(`${BASE_URL}/api/v2.2/films/${id}/external_sources`)
}

export async function getPersonById(id: string): Promise<Person> {
  return fetchJson<Person>(`${BASE_URL}/api/v1/staff/${id}`)
}