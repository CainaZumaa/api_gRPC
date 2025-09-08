export interface Movie {
  id: string;
  title: string;
  releaseYear: number;
  genreId: string;
  genreName?: string;
  actorIds: string[];
  actorNames?: string[];
}
