import { Movie } from "../entities/Movie";
import { MovieActor } from "../entities/MovieActor";

export class MovieDataSource {
  private movies: Movie[] = [
    {
      id: "1",
      title: "The Matrix",
      releaseYear: 1999,
      genreId: "1",
      actorIds: ["1", "2"],
    },
    {
      id: "2",
      title: "Inception",
      releaseYear: 2010,
      genreId: "2",
      actorIds: ["2", "3"],
    },
  ];

  private movieActors: MovieActor[] = [
    { movieId: "1", actorId: "1" },
    { movieId: "1", actorId: "2" },
    { movieId: "2", actorId: "2" },
    { movieId: "2", actorId: "3" },
  ];

  findAll(): Movie[] {
    return this.movies;
  }

  findById(id: string): Movie | undefined {
    return this.movies.find((movie) => movie.id === id);
  }

  create(movie: Omit<Movie, "id">): Movie {
    const newMovie: Movie = {
      ...movie,
      id: this.generateId(),
    };
    this.movies.push(newMovie);
    return newMovie;
  }

  update(id: string, movieData: Partial<Omit<Movie, "id">>): Movie | undefined {
    const index = this.movies.findIndex((movie) => movie.id === id);
    if (index === -1) return undefined;

    this.movies[index] = { ...this.movies[index], ...movieData };
    return this.movies[index];
  }

  delete(id: string): boolean {
    const index = this.movies.findIndex((movie) => movie.id === id);
    if (index === -1) return false;

    this.movies.splice(index, 1);
    this.movieActors = this.movieActors.filter((ma) => ma.movieId !== id);
    return true;
  }

  findActorsByMovieId(movieId: string): string[] {
    return this.movieActors
      .filter((ma) => ma.movieId === movieId)
      .map((ma) => ma.actorId);
  }

  addActorToMovie(movieId: string, actorId: string): boolean {
    const exists = this.movieActors.some(
      (ma) => ma.movieId === movieId && ma.actorId === actorId
    );

    if (exists) return false;

    this.movieActors.push({ movieId, actorId });
    return true;
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
