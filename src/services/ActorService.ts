import { Actor } from "../entities/Actor";
import { ActorDataSource } from "../datasources/ActorDataSource";

export class ActorService {
  constructor(private actorDataSource: ActorDataSource) {}

  async listActors(): Promise<Actor[]> {
    return this.actorDataSource.findAll();
  }

  async getActor(id: string): Promise<Actor | null> {
    return this.actorDataSource.findById(id) || null;
  }

  async createActor(name: string, birthDate: string): Promise<Actor> {
    return this.actorDataSource.create({ name, birthDate });
  }

  async updateActor(
    id: string,
    name: string,
    birthDate: string
  ): Promise<Actor | null> {
    return this.actorDataSource.update(id, { name, birthDate }) || null;
  }

  async deleteActor(id: string): Promise<boolean> {
    return this.actorDataSource.delete(id);
  }
}
