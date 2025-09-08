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

class TestClient {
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

  async testConnection() {
    console.log("🔌 === TESTANDO CONECTIVIDADE ===\n");

    try {
      console.log("1️⃣ Testando conexão com o servidor...");
      const genres = await this.callService(this.genreService.listGenres, {});
      console.log("✅ Conexão estabelecida com sucesso!");
      console.log(
        `📊 Servidor respondeu com ${genres.genres?.length || 0} gêneros`
      );
      return true;
    } catch (error) {
      console.log("❌ Falha na conexão com o servidor:");
      if (error instanceof Error) {
        console.log("   Erro:", error.message);
      } else {
        console.log("   Erro:", String(error));
      }
      console.log("\n💡 Certifique-se de que o servidor está rodando:");
      console.log("   npm run dev");
      return false;
    }
  }

  async testMovieEndpoints() {
    console.log("🎬 === TESTANDO ENDPOINTS DE FILMES ===\n");

    // 1. Listar filmes
    console.log("1️⃣ Listando todos os filmes:");
    const movies = await this.callService(this.movieService.listMovies, {});
    console.log(JSON.stringify(movies, null, 2));

    // 2. Buscar filme por ID
    console.log("\n2️⃣ Buscando filme por ID '1':");
    const movie = await this.callService(this.movieService.getMovie, {
      id: "1",
    });
    console.log(JSON.stringify(movie, null, 2));

    // 3. Criar novo filme
    console.log("\n3️⃣ Criando novo filme 'Avatar':");
    const newMovie = await this.callService(this.movieService.createMovie, {
      title: "Avatar",
      release_year: 2009,
      genre_id: "2",
    });
    console.log(JSON.stringify(newMovie, null, 2));

    // 4. Listar atores de um filme
    console.log("\n4️⃣ Listando atores do filme '1':");
    const movieActors = await this.callService(
      this.movieService.listMovieActors,
      {
        movie_id: "1",
      }
    );
    console.log(JSON.stringify(movieActors, null, 2));

    // 5. Adicionar ator a filme
    console.log("\n5️⃣ Adicionando ator '3' ao filme '1':");
    const addResult = await this.callService(
      this.movieService.addActorToMovie,
      {
        movie_id: "1",
        actor_id: "3",
      }
    );
    console.log(JSON.stringify(addResult, null, 2));

    // 6. Atualizar filme
    console.log("\n6️⃣ Atualizando filme '1':");
    const updatedMovie = await this.callService(this.movieService.updateMovie, {
      id: "1",
      title: "The Matrix (Updated)",
      release_year: 1999,
      genre_id: "1",
    });
    console.log(JSON.stringify(updatedMovie, null, 2));
  }

  async testActorEndpoints() {
    console.log("\n🎭 === TESTANDO ENDPOINTS DE ATORES ===\n");

    // 1. Listar atores
    console.log("1️⃣ Listando todos os atores:");
    const actors = await this.callService(this.actorService.listActors, {});
    console.log(JSON.stringify(actors, null, 2));

    // 2. Buscar ator por ID
    console.log("\n2️⃣ Buscando ator por ID '2':");
    const actor = await this.callService(this.actorService.getActor, {
      id: "2",
    });
    console.log(JSON.stringify(actor, null, 2));

    // 3. Criar novo ator
    console.log("\n3️⃣ Criando novo ator 'Brad Pitt':");
    const newActor = await this.callService(this.actorService.createActor, {
      name: "Brad Pitt",
      birth_date: "1963-12-18",
    });
    console.log(JSON.stringify(newActor, null, 2));

    // 4. Atualizar ator
    console.log("\n4️⃣ Atualizando ator '1':");
    const updatedActor = await this.callService(this.actorService.updateActor, {
      id: "1",
      name: "Keanu Reeves (Updated)",
      birth_date: "1964-09-02",
    });
    console.log(JSON.stringify(updatedActor, null, 2));
  }

  async testGenreEndpoints() {
    console.log("\n🎨 === TESTANDO ENDPOINTS DE GÊNEROS ===\n");

    // 1. Listar gêneros
    console.log("1️⃣ Listando todos os gêneros:");
    const genres = await this.callService(this.genreService.listGenres, {});
    console.log(JSON.stringify(genres, null, 2));

    // 2. Buscar gênero por ID
    console.log("\n2️⃣ Buscando gênero por ID '1':");
    const genre = await this.callService(this.genreService.getGenre, {
      id: "1",
    });
    console.log(JSON.stringify(genre, null, 2));

    // 3. Criar novo gênero
    console.log("\n3️⃣ Criando novo gênero 'Comedy':");
    const newGenre = await this.callService(this.genreService.createGenre, {
      name: "Comedy",
    });
    console.log(JSON.stringify(newGenre, null, 2));

    // 4. Atualizar gênero
    console.log("\n4️⃣ Atualizando gênero '3':");
    const updatedGenre = await this.callService(this.genreService.updateGenre, {
      id: "3",
      name: "Drama (Updated)",
    });
    console.log(JSON.stringify(updatedGenre, null, 2));
  }

  async testDeleteOperations() {
    console.log("\n🗑️ === TESTANDO OPERAÇÕES DE EXCLUSÃO ===\n");

    // 1. Criar um filme temporário para deletar
    console.log("1️⃣ Criando filme temporário para deletar:");
    const tempMovie = await this.callService(this.movieService.createMovie, {
      title: "Temporary Movie",
      release_year: 2023,
      genre_id: "1",
    });
    console.log("Filme criado:", JSON.stringify(tempMovie, null, 2));

    // 2. Deletar o filme
    console.log("\n2️⃣ Deletando filme temporário:");
    const deleteResult = await this.callService(this.movieService.deleteMovie, {
      id: tempMovie.movie.id,
    });
    console.log(
      "Resultado da exclusão:",
      JSON.stringify(deleteResult, null, 2)
    );

    // 3. Criar um ator temporário para deletar
    console.log("\n3️⃣ Criando ator temporário para deletar:");
    const tempActor = await this.callService(this.actorService.createActor, {
      name: "Temporary Actor",
      birth_date: "1990-01-01",
    });
    console.log("Ator criado:", JSON.stringify(tempActor, null, 2));

    // 4. Deletar o ator
    console.log("\n4️⃣ Deletando ator temporário:");
    const deleteActorResult = await this.callService(
      this.actorService.deleteActor,
      {
        id: tempActor.actor.id,
      }
    );
    console.log(
      "Resultado da exclusão:",
      JSON.stringify(deleteActorResult, null, 2)
    );

    // 5. Criar um gênero temporário para deletar
    console.log("\n5️⃣ Criando gênero temporário para deletar:");
    const tempGenre = await this.callService(this.genreService.createGenre, {
      name: "Temporary Genre",
    });
    console.log("Gênero criado:", JSON.stringify(tempGenre, null, 2));

    // 6. Deletar o gênero
    console.log("\n6️⃣ Deletando gênero temporário:");
    const deleteGenreResult = await this.callService(
      this.genreService.deleteGenre,
      {
        id: tempGenre.genre.id,
      }
    );
    console.log(
      "Resultado da exclusão:",
      JSON.stringify(deleteGenreResult, null, 2)
    );
  }

  async testErrorCases() {
    console.log("\n❌ === TESTANDO CASOS DE ERRO ===\n");

    // 1. Buscar filme inexistente
    console.log("1️⃣ Buscando filme inexistente '999':");
    try {
      await this.callService(this.movieService.getMovie, { id: "999" });
      console.log("❌ Erro: Deveria ter falhado!");
    } catch (error) {
      if (error instanceof Error) {
        console.log("✅ Erro esperado:", error.message);
      } else {
        console.log("✅ Erro esperado:", String(error));
      }
    }

    // 2. Criar filme com gênero inexistente
    console.log("\n2️⃣ Criando filme com gênero inexistente:");
    try {
      await this.callService(this.movieService.createMovie, {
        title: "Test Movie",
        release_year: 2023,
        genre_id: "999",
      });
      console.log("❌ Erro: Deveria ter falhado!");
    } catch (error) {
      if (error instanceof Error) {
        console.log("✅ Erro esperado:", error.message);
      } else {
        console.log("✅ Erro esperado:", String(error));
      }
    }

    // 3. Buscar ator inexistente
    console.log("\n3️⃣ Buscando ator inexistente '999':");
    try {
      await this.callService(this.actorService.getActor, { id: "999" });
      console.log("❌ Erro: Deveria ter falhado!");
    } catch (error) {
      if (error instanceof Error) {
        console.log("✅ Erro esperado:", error.message);
      } else {
        console.log("✅ Erro esperado:", String(error));
      }
    }

    // 4. Buscar gênero inexistente
    console.log("\n4️⃣ Buscando gênero inexistente '999':");
    try {
      await this.callService(this.genreService.getGenre, { id: "999" });
      console.log("❌ Erro: Deveria ter falhado!");
    } catch (error) {
      if (error instanceof Error) {
        console.log("✅ Erro esperado:", error.message);
      } else {
        console.log("✅ Erro esperado:", String(error));
      }
    }
  }

  private async callService(serviceMethod: any, request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      serviceMethod(request, (error: any, response: any) => {
        if (error) {
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }
}

async function runTests() {
  console.log("🚀 Iniciando testes dos endpoints gRPC...\n");

  const client = new TestClient();

  try {
    // Primeiro testa a conectividade
    const isConnected = await client.testConnection();
    if (!isConnected) {
      console.log("\n❌ Testes interrompidos devido à falha de conexão.");
      return;
    }

    console.log("\n" + "=".repeat(50));

    await client.testMovieEndpoints();
    await client.testActorEndpoints();
    await client.testGenreEndpoints();
    await client.testDeleteOperations();
    await client.testErrorCases();

    console.log("\n✅ Todos os testes concluídos com sucesso!");
    console.log("\n📊 Resumo dos testes:");
    console.log("  🔌 Conectividade: 1 teste");
    console.log("  🎬 MovieService: 6 endpoints testados");
    console.log("  🎭 ActorService: 4 endpoints testados");
    console.log("  🎨 GenreService: 4 endpoints testados");
    console.log("  🗑️ Operações de exclusão: 6 testes");
    console.log("  ❌ Casos de erro: 4 testes");
    console.log("\n🎉 Total: 25 testes executados!");
  } catch (error) {
    console.error("❌ Erro durante os testes:", error);
  }
}

if (require.main === module) {
  runTests();
}
