export type FilmsList = {
  total: number,
  totalPages: number,
  items: FilmsItem[]
}

export type FilmsItem = {
  kinopoiskId: number,
  nameRu: string | null,
  nameOriginal: string | null,
  posterUrl: string,
  ratingKinopoisk: number | null,
  ratingImdb: number | null,
  year: number | null,
  type: 'FILM' | 'TV_SHOW' | 'TV_SERIES' | 'MINI_SERIES' | 'ALL',
  countries: Country[] | null,
  genres: Genre[] | null,
}

export type CardFilm = {
  kinopoiskId: number,
  nameRu: string | null,
  nameOriginal: string | null,
  posterUrl: string,
  year?: number | null,
}

export type Film = {
  kinopoiskId: number,
  nameRu: string | null,
  nameOriginal: string | null,
  posterUrl: string,
  ratingKinopoisk: number | null,
  ratingImdb: number | null,
  webUrl: string | null,
  year: number | null,
  filmLength: number | null,
  slogan: string | null,
  description: string | null,
  shortDescription: string | null,
  editorAnnotation: string | null,
  type: 'FILM' | 'TV_SHOW' | 'TV_SERIES' | 'MINI_SERIES' | 'VIDEO',
  countries: Country[] | null,
  genres: Genre[] | null,
  ratingAgeLimits: string | null,
  ratingMpaa: string | null,
  startYear: number | null,
  endYear: number | null,
  serial: boolean,
  shortFilm: boolean,
  completed: boolean,
}

type Country = {
  country: string,
}

type Genre = {
  genre: string,
}

export type FilmRelationsList = {
  total: number,
  totalPages: number,
  items: FilmRelations[]
}

export type FilmRelations = {
  kinopoiskId: number,
  filmId?: number,
  nameRu: string | null,
  nameEn: string | null,
  nameOriginal: string | null,
  posterUrl: string,
  posterUrlPreview: string,
  relationType: 'SIMILAR' | 'SEQUEL' | 'SPOOFED' | 'REFERENCES_IN' | 'REFERENCES' | 'PREQUEL' | 'EDITED_INTO' | 'SPIN_OFF' | 'REMAKE' | 'SPOOFS' | 'VERSION'
}

export type FiltersId = {
  genres: GenreFilter[],
  countries: CountryFilter[],
}

type GenreFilter = {
  id: number,
  genre: string,
}

type CountryFilter = {
  id: number,
  country: string,
}

export type CatalogFilters = {
  countries?: number,
  genres?: number,
  order?: 'RATING' | 'NUM_VOTE' | 'YEAR',
  type?: 'FILM' | 'TV_SHOW' | 'TV_SERIES' | 'MINI_SERIES' | 'ALL',
  ratingFrom?: number,
  ratingTo?: number,
  yearFrom?: number,
  yearTo?: number,
  imdbId?: string,
  keyword?: string,
  page?: number,
}

export type Videos = {
  total: number,
  items: VideosItems[]
}

type VideosItems = {
  url: string,
  name: string,
  site: 'YOUTUBE' | 'YANDEX_DISK' | 'KINOPOISK_WIDGET' | 'UNKNOWN'
}

type ProfessionKey = 'WRITER' | 'OPERATOR' | 'EDITOR' | 'COMPOSER' | 'PRODUCER_USSR' | 'HIMSELF' | 'HERSELF' | 'HRONO_TITR_MALE' | 'HRONO_TITR_FEMALE' | 'VOICE_MALE' | 'VOICE_FEMALE' | 'TRANSLATOR' | 'DIRECTOR' | 'DESIGN' | 'PRODUCER' | 'ACTOR' | 'VOICE_DIRECTOR' | 'UNKNOWN'

export type Staff = {
  staffId: number,
  nameRu: string | null,
  nameEn: string | null,
  description: string | null,
  posterUrl: string | null,
  professionText: string,
  professionKey: ProfessionKey,
}

export type Images = {
  total: number,
  totalPages: number,
  items: ImagesItem[],
}

type ImagesItem = {
  imageUrl: string,
  previewUrl: string,
}

export type Seasons = {
  total: number,
  items: SeasonsItem[]
}

type SeasonsItem = {
  number: number,
  episodes: EpisodesItem[]
}

type EpisodesItem = {
  seasonNumber: number,
  episodeNumber: number,
  nameRu: string | null,
  nameEn: string | null,
  synopsis: string | null,
  releaseDate: string | null,
}

export type ExternalSources = {
  total: number,
  items: ExternalSourcesItem[]
}

type ExternalSourcesItem = {
  url: string,
  platform: string,
  logoUrl: string,
}

export type Person = {
  personId: number,
  webUrl: string | null,
  nameRu: string | null,
  nameEn: string | null,
  sex: 'MALE' | 'FEMALE' | 'UNKNOWN',
  posterUrl: string,
  growth: number | null,
  birthday: string | null,
  death: string | null,
  age: number | null,
  birthplace: string | null,
  deathplace: string | null,
  hasAwards: number | null,
  profession: string | null,
  facts: string[],
  films: PersonFilms[]
}

type PersonFilms = {
  filmId: number,
  nameRu: string | null,
  nameEn: string | null,
  rating: string | null,
  year: string | null,
  general: boolean,
  description: string | null,
  professionKey: ProfessionKey
}