import { Movie } from "../entities/Movie";
import { Actor } from "../entities/Actor";
import { MovieDataSource } from "../datasources/MovieDataSource";
import { ActorDataSource } from "../datasources/ActorDataSource";
import { GenreDataSource } from "../datasources/GenreDataSource";

export class MovieService {
  constructor(
    private movieDataSource: MovieDataSource,
    private actorDataSource: ActorDataSource,
    private genreDataSource: GenreDataSource
  ) {}

  async listMovies(): Promise<Movie[]> {
    const movies = this.movieDataSource.findAll();
    return this.enrichMoviesWithRelatedData(movies);
  }

  async getMovie(id: string): Promise<Movie | null> {
    const movie = this.movieDataSource.findById(id);
    if (!movie) return null;

    const enrichedMovies = await this.enrichMoviesWithRelatedData([movie]);
    return enrichedMovies[0];
  }

  async createMovie(
    title: string,
    releaseYear: number,
    genreId: string
  ): Promise<Movie | null> {
    const genre = this.genreDataSource.findById(genreId);
    if (!genre) return null;

    const movie = this.movieDataSource.create({
      title,
      releaseYear,
      genreId,
      actorIds: [],
    });

    const enrichedMovies = await this.enrichMoviesWithRelatedData([movie]);
    return enrichedMovies[0];
  }

  async updateMovie(
    id: string,
    title: string,
    releaseYear: number,
    genreId: string
  ): Promise<Movie | null> {
    const genre = this.genreDataSource.findById(genreId);
    if (!genre) return null;

    const movie = this.movieDataSource.update(id, {
      title,
      releaseYear,
      genreId,
    });

    if (!movie) return null;

    const enrichedMovies = await this.enrichMoviesWithRelatedData([movie]);
    return enrichedMovies[0];
  }

  async deleteMovie(id: string): Promise<boolean> {
    return this.movieDataSource.delete(id);
  }

  async listMovieActors(movieId: string): Promise<Actor[]> {
    const movie = this.movieDataSource.findById(movieId);
    if (!movie) return [];

    const actorIds = this.movieDataSource.findActorsByMovieId(movieId);
    const actors = this.actorDataSource.findAll();

    return actors.filter((actor) => actorIds.includes(actor.id));
  }

  async addActorToMovie(movieId: string, actorId: string): Promise<boolean> {
    const movie = this.movieDataSource.findById(movieId);
    const actor = this.actorDataSource.findById(actorId);

    if (!movie || !actor) return false;

    return this.movieDataSource.addActorToMovie(movieId, actorId);
  }

  private async enrichMoviesWithRelatedData(movies: Movie[]): Promise<Movie[]> {
    const actors = this.actorDataSource.findAll();
    const genres = this.genreDataSource.findAll();

    return movies.map((movie) => {
      const genre = genres.find((g) => g.id === movie.genreId);
      const movieActors = actors.filter((actor) =>
        this.movieDataSource.findActorsByMovieId(movie.id).includes(actor.id)
      );

      return {
        ...movie,
        genreName: genre?.name,
        actorNames: movieActors.map((actor) => actor.name),
      };
    });
  }
}
