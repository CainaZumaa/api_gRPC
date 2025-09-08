import { Actor } from "../entities/Actor";

export class ActorDataSource {
  private actors: Actor[] = [
    {
      id: "1",
      name: "Keanu Reeves",
      birthDate: "1964-09-02",
    },
    {
      id: "2",
      name: "Leonardo DiCaprio",
      birthDate: "1974-11-11",
    },
    {
      id: "3",
      name: "Ryan Gosling",
      birthDate: "1980-11-12",
    },
  ];

  findAll(): Actor[] {
    return this.actors;
  }

  findById(id: string): Actor | undefined {
    return this.actors.find((actor) => actor.id === id);
  }

  create(actor: Omit<Actor, "id">): Actor {
    const newActor: Actor = {
      ...actor,
      id: this.generateId(),
    };
    this.actors.push(newActor);
    return newActor;
  }

  update(id: string, actorData: Partial<Omit<Actor, "id">>): Actor | undefined {
    const index = this.actors.findIndex((actor) => actor.id === id);
    if (index === -1) return undefined;

    this.actors[index] = { ...this.actors[index], ...actorData };
    return this.actors[index];
  }

  delete(id: string): boolean {
    const index = this.actors.findIndex((actor) => actor.id === id);
    if (index === -1) return false;

    this.actors.splice(index, 1);
    return true;
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
