import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { MovieDataSource } from "./datasources/MovieDataSource";
import { ActorDataSource } from "./datasources/ActorDataSource";
import { GenreDataSource } from "./datasources/GenreDataSource";
import { MovieService } from "./services/MovieService";
import { ActorService } from "./services/ActorService";
import { GenreService } from "./services/GenreService";
import { MovieHandler } from "./handlers/MovieHandler";
import { ActorHandler } from "./handlers/ActorHandler";
import { GenreHandler } from "./handlers/GenreHandler";

const PROTO_PATH = "./proto/movies.proto";
const PORT = 50051;

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const moviesProto = grpc.loadPackageDefinition(packageDefinition) as any;

function main() {
  console.log("Starting gRPC Movies API Server...");

  const datasources = {
    movie: new MovieDataSource(),
    actor: new ActorDataSource(),
    genre: new GenreDataSource(),
  };

  const services = {
    movie: new MovieService(
      datasources.movie,
      datasources.actor,
      datasources.genre
    ),
    actor: new ActorService(datasources.actor),
    genre: new GenreService(datasources.genre),
  };

  const handlers = {
    movie: new MovieHandler(services.movie, services.actor),
    actor: new ActorHandler(services.actor),
    genre: new GenreHandler(services.genre),
  };

  const server = new grpc.Server();

  server.addService(moviesProto.movies.MovieService.service, {
    listMovies: handlers.movie.listMovies.bind(handlers.movie),
    getMovie: handlers.movie.getMovie.bind(handlers.movie),
    createMovie: handlers.movie.createMovie.bind(handlers.movie),
    updateMovie: handlers.movie.updateMovie.bind(handlers.movie),
    deleteMovie: handlers.movie.deleteMovie.bind(handlers.movie),
    listMovieActors: handlers.movie.listMovieActors.bind(handlers.movie),
    addActorToMovie: handlers.movie.addActorToMovie.bind(handlers.movie),
  });

  server.addService(moviesProto.movies.ActorService.service, {
    listActors: handlers.actor.listActors.bind(handlers.actor),
    getActor: handlers.actor.getActor.bind(handlers.actor),
    createActor: handlers.actor.createActor.bind(handlers.actor),
    updateActor: handlers.actor.updateActor.bind(handlers.actor),
    deleteActor: handlers.actor.deleteActor.bind(handlers.actor),
  });

  server.addService(moviesProto.movies.GenreService.service, {
    listGenres: handlers.genre.listGenres.bind(handlers.genre),
    getGenre: handlers.genre.getGenre.bind(handlers.genre),
    createGenre: handlers.genre.createGenre.bind(handlers.genre),
    updateGenre: handlers.genre.updateGenre.bind(handlers.genre),
    deleteGenre: handlers.genre.deleteGenre.bind(handlers.genre),
  });

  server.bindAsync(
    `0.0.0.0:${PORT}`,
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {
      if (err) {
        console.error("Failed to start server:", err);
        return;
      }

      console.log(`✅ gRPC server running on port ${port}`);
      console.log("Available services:");
      console.log("- MovieService");
      console.log("- ActorService");
      console.log("- GenreService");
      server.start();
    }
  );
}

main();
