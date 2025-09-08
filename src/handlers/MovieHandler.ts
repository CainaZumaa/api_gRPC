import * as grpc from "@grpc/grpc-js";
import { MovieService } from "../services/MovieService";
import { ActorService } from "../services/ActorService";

export class MovieHandler {
  constructor(
    private movieService: MovieService,
    private actorService: ActorService
  ) {}

  async listMovies(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const movies = await this.movieService.listMovies();
      callback(null, { movies });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async getMovie(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const movie = await this.movieService.getMovie(id);

      if (!movie) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Movie not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { movie });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async createMovie(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { title, release_year, genre_id } = call.request;
      const movie = await this.movieService.createMovie(
        title,
        release_year,
        genre_id
      );

      if (!movie) {
        const error = {
          code: grpc.status.INVALID_ARGUMENT,
          message: "Invalid genre ID",
        };
        callback(error, null);
        return;
      }

      callback(null, { movie });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async updateMovie(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id, title, release_year, genre_id } = call.request;
      const movie = await this.movieService.updateMovie(
        id,
        title,
        release_year,
        genre_id
      );

      if (!movie) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Movie not found or invalid genre ID",
        };
        callback(error, null);
        return;
      }

      callback(null, { movie });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async deleteMovie(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const success = await this.movieService.deleteMovie(id);

      if (!success) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Movie not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { success: true });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async listMovieActors(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { movie_id } = call.request;
      const actors = await this.movieService.listMovieActors(movie_id);
      callback(null, { actors });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async addActorToMovie(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { movie_id, actor_id } = call.request;
      const success = await this.movieService.addActorToMovie(
        movie_id,
        actor_id
      );

      if (!success) {
        const error = {
          code: grpc.status.INVALID_ARGUMENT,
          message: "Movie or actor not found, or actor already added to movie",
        };
        callback(error, null);
        return;
      }

      callback(null, { success: true });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }
}
