import * as grpc from "@grpc/grpc-js";
import { GenreService } from "../services/GenreService";

export class GenreHandler {
  constructor(private genreService: GenreService) {}

  async listGenres(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const genres = await this.genreService.listGenres();
      callback(null, { genres });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async getGenre(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const genre = await this.genreService.getGenre(id);

      if (!genre) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Genre not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { genre });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async createGenre(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { name } = call.request;
      const genre = await this.genreService.createGenre(name);
      callback(null, { genre });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async updateGenre(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id, name } = call.request;
      const genre = await this.genreService.updateGenre(id, name);

      if (!genre) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Genre not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { genre });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async deleteGenre(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const success = await this.genreService.deleteGenre(id);

      if (!success) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Genre not found",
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
