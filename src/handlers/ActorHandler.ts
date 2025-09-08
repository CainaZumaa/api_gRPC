import * as grpc from "@grpc/grpc-js";
import { ActorService } from "../services/ActorService";

export class ActorHandler {
  constructor(private actorService: ActorService) {}

  async listActors(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const actors = await this.actorService.listActors();
      callback(null, { actors });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async getActor(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const actor = await this.actorService.getActor(id);

      if (!actor) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Actor not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { actor });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async createActor(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { name, birth_date } = call.request;
      const actor = await this.actorService.createActor(name, birth_date);
      callback(null, { actor });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async updateActor(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id, name, birth_date } = call.request;
      const actor = await this.actorService.updateActor(id, name, birth_date);

      if (!actor) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Actor not found",
        };
        callback(error, null);
        return;
      }

      callback(null, { actor });
    } catch (error) {
      callback(error as grpc.ServiceError, null);
    }
  }

  async deleteActor(
    call: grpc.ServerUnaryCall<any, any>,
    callback: grpc.sendUnaryData<any>
  ) {
    try {
      const { id } = call.request;
      const success = await this.actorService.deleteActor(id);

      if (!success) {
        const error = {
          code: grpc.status.NOT_FOUND,
          message: "Actor not found",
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
