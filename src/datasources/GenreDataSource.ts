import { Genre } from "../entities/Genre";

export class GenreDataSource {
  private genres: Genre[] = [
    {
      id: "1",
      name: "Action",
    },
    {
      id: "2",
      name: "Horror",
    },
    {
      id: "3",
      name: "Drama",
    },
  ];

  findAll(): Genre[] {
    return this.genres;
  }

  findById(id: string): Genre | undefined {
    return this.genres.find((genre) => genre.id === id);
  }

  create(genre: Omit<Genre, "id">): Genre {
    const newGenre: Genre = {
      ...genre,
      id: this.generateId(),
    };
    this.genres.push(newGenre);
    return newGenre;
  }

  update(id: string, genreData: Partial<Omit<Genre, "id">>): Genre | undefined {
    const index = this.genres.findIndex((genre) => genre.id === id);
    if (index === -1) return undefined;

    this.genres[index] = { ...this.genres[index], ...genreData };
    return this.genres[index];
  }

  delete(id: string): boolean {
    const index = this.genres.findIndex((genre) => genre.id === id);
    if (index === -1) return false;

    this.genres.splice(index, 1);
    return true;
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
