import { Genre } from "../entities/Genre";
import { GenreDataSource } from "../datasources/GenreDataSource";

export class GenreService {
  constructor(private genreDataSource: GenreDataSource) {}

  async listGenres(): Promise<Genre[]> {
    return this.genreDataSource.findAll();
  }

  async getGenre(id: string): Promise<Genre | null> {
    return this.genreDataSource.findById(id) || null;
  }

  async createGenre(name: string): Promise<Genre> {
    return this.genreDataSource.create({ name });
  }

  async updateGenre(id: string, name: string): Promise<Genre | null> {
    return this.genreDataSource.update(id, { name }) || null;
  }

  async deleteGenre(id: string): Promise<boolean> {
    return this.genreDataSource.delete(id);
  }
}
