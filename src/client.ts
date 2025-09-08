import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";

const PROTO_PATH = "./proto/movies.proto";
const SERVER_URL = "localhost:50051";

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const moviesProto = grpc.loadPackageDefinition(packageDefinition) as any;

class MoviesClient {
  private movieService: any;
  private actorService: any;
  private genreService: any;

  constructor() {
    this.movieService = new moviesProto.movies.MovieService(
      SERVER_URL,
      grpc.credentials.createInsecure()
    );
    this.actorService = new moviesProto.movies.ActorService(
      SERVER_URL,
      grpc.credentials.createInsecure()
    );
    this.genreService = new moviesProto.movies.GenreService(
      SERVER_URL,
      grpc.credentials.createInsecure()
    );
  }

  async listMovies() {
    return new Promise((resolve, reject) => {
      this.movieService.listMovies({}, (error: any, response: any) => {
        if (error) {
          console.error("Error listing movies:", error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async getMovie(id: string) {
    return new Promise((resolve, reject) => {
      this.movieService.getMovie({ id }, (error: any, response: any) => {
        if (error) {
          console.error("Error getting movie:", error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async createMovie(title: string, releaseYear: number, genreId: string) {
    return new Promise((resolve, reject) => {
      this.movieService.createMovie(
        { title, release_year: releaseYear, genre_id: genreId },
        (error: any, response: any) => {
          if (error) {
            console.error("Error creating movie:", error);
            reject(error);
          } else {
            resolve(response);
          }
        }
      );
    });
  }

  async updateMovie(
    id: string,
    title: string,
    releaseYear: number,
    genreId: string
  ) {
    return new Promise((resolve, reject) => {
      this.movieService.updateMovie(
        { id, title, release_year: releaseYear, genre_id: genreId },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async deleteMovie(id: string) {
    return new Promise((resolve, reject) => {
      this.movieService.deleteMovie({ id }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async listMovieActors(movieId: string) {
    return new Promise((resolve, reject) => {
      this.movieService.listMovieActors(
        { movie_id: movieId },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async addActorToMovie(movieId: string, actorId: string) {
    return new Promise((resolve, reject) => {
      this.movieService.addActorToMovie(
        { movie_id: movieId, actor_id: actorId },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async listActors() {
    return new Promise((resolve, reject) => {
      this.actorService.listActors({}, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async getActor(id: string) {
    return new Promise((resolve, reject) => {
      this.actorService.getActor({ id }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async createActor(name: string, birthDate: string) {
    return new Promise((resolve, reject) => {
      this.actorService.createActor(
        { name, birth_date: birthDate },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async updateActor(id: string, name: string, birthDate: string) {
    return new Promise((resolve, reject) => {
      this.actorService.updateActor(
        { id, name, birth_date: birthDate },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async deleteActor(id: string) {
    return new Promise((resolve, reject) => {
      this.actorService.deleteActor({ id }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async listGenres() {
    return new Promise((resolve, reject) => {
      this.genreService.listGenres({}, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async getGenre(id: string) {
    return new Promise((resolve, reject) => {
      this.genreService.getGenre({ id }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async createGenre(name: string) {
    return new Promise((resolve, reject) => {
      this.genreService.createGenre({ name }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }

  async updateGenre(id: string, name: string) {
    return new Promise((resolve, reject) => {
      this.genreService.updateGenre(
        { id, name },
        (error: any, response: any) => {
          if (error) reject(error);
          else resolve(response);
        }
      );
    });
  }

  async deleteGenre(id: string) {
    return new Promise((resolve, reject) => {
      this.genreService.deleteGenre({ id }, (error: any, response: any) => {
        if (error) reject(error);
        else resolve(response);
      });
    });
  }
}

async function demonstrateClient() {
  console.log("🚀 Starting gRPC Client Demo...\n");
  const client = new MoviesClient();

  try {
    console.log("=== Testing Movies API ===\n");

    console.log("1. Listing all movies:");
    const movies = await client.listMovies();
    console.log(JSON.stringify(movies, null, 2));

    console.log("\n2. Getting movie by ID:");
    const movie = await client.getMovie("1");
    console.log(JSON.stringify(movie, null, 2));

    console.log("\n3. Creating a new movie:");
    const newMovie = await client.createMovie("Interstellar", 2014, "2");
    console.log(JSON.stringify(newMovie, null, 2));

    console.log("\n4. Listing movie actors:");
    const movieActors = await client.listMovieActors("1");
    console.log(JSON.stringify(movieActors, null, 2));

    console.log("\n5. Adding actor to movie:");
    const addResult = await client.addActorToMovie("1", "3");
    console.log(JSON.stringify(addResult, null, 2));

    console.log("\n=== Testing Actors API ===\n");

    console.log("6. Listing all actors:");
    const actors = await client.listActors();
    console.log(JSON.stringify(actors, null, 2));

    console.log("\n7. Creating a new actor:");
    const newActor = await client.createActor("Tom Hanks", "1956-07-09");
    console.log(JSON.stringify(newActor, null, 2));

    console.log("\n=== Testing Genres API ===\n");

    console.log("8. Listing all genres:");
    const genres = await client.listGenres();
    console.log(JSON.stringify(genres, null, 2));

    console.log("\n9. Creating a new genre:");
    const newGenre = await client.createGenre("Thriller");
    console.log(JSON.stringify(newGenre, null, 2));

    console.log("\n✅ Testing completed successfully!");
  } catch (error) {
    console.error("❌ Error during testing:", error);
  }
}

if (require.main === module) {
  demonstrateClient();
}
