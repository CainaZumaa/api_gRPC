# 🎬 API gRPC - Movies Management

Uma API gRPC completa para gerenciamento de filmes, atores e gêneros, implementada com TypeScript seguindo arquitetura em camadas.

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas bem definida:

```
src/
├── entities/          # Entidades do domínio
├── datasources/       # Camada de acesso a dados (arrays simulados)
├── services/          # Camada de negócio
├── handlers/          # Handlers gRPC (camada de transporte)
├── server.ts          # Servidor gRPC
└── client.ts          # Cliente de demonstração
```

## 🚀 Funcionalidades

### MovieService
- ✅ Listar todos os filmes
- ✅ Obter filme por ID
- ✅ Criar filme
- ✅ Atualizar filme
- ✅ Deletar filme
- ✅ Listar atores de um filme
- ✅ Adicionar ator a um filme

### ActorService
- ✅ Listar todos os atores
- ✅ Obter ator por ID
- ✅ Criar ator
- ✅ Atualizar ator
- ✅ Deletar ator

### GenreService
- ✅ Listar todos os gêneros
- ✅ Obter gênero por ID
- ✅ Criar gênero
- ✅ Atualizar gênero
- ✅ Deletar gênero

## 🔗 Relacionamentos

- **Filme ↔ Ator**: Relacionamento N:N (um filme pode ter vários atores, um ator pode estar em vários filmes)
- **Filme → Gênero**: Relacionamento N:1 (um filme tem um gênero, um gênero pode ter vários filmes)

## 🛠️ Tecnologias

- **Node.js** + **TypeScript**
- **gRPC** com Protocol Buffers
- **@grpc/grpc-js** - Implementação gRPC para Node.js
- **@grpc/proto-loader** - Carregamento dinâmico de arquivos .proto

## 📦 Instalação

```bash
# Clone o repositório
git clone <seu-repo-url>
cd api_gRPC

# Instale as dependências
npm install
```

## 🚀 Execução

### Servidor
```bash
npm run dev
```

### Cliente de Demonstração
```bash
npm run client
```

### Cliente de Testes
```bash
npm run test
```

## 🧪 Testando a API

### 1. Postman (Recomendado)
1. Abra o Postman
2. Crie uma nova requisição gRPC
3. URL: `localhost:50051`
4. Importe o arquivo `proto/movies.proto`
5. Teste os métodos disponíveis

### 2. grpcurl (CLI)
```bash
# Listar filmes
grpcurl -plaintext -d '{}' localhost:50051 movies.MovieService/ListMovies

# Buscar filme por ID
grpcurl -plaintext -d '{"id": "1"}' localhost:50051 movies.MovieService/GetMovie

# Criar filme
grpcurl -plaintext -d '{"title": "Avatar", "release_year": 2009, "genre_id": "2"}' localhost:50051 movies.MovieService/CreateMovie
```

### 3. BloomRPC
1. Baixe o BloomRPC
2. Importe `proto/movies.proto`
3. Conecte em `localhost:50051`
4. Teste os métodos visualmente

## 📋 Exemplos de Uso

### Criar um Filme
```json
{
  "title": "Interstellar",
  "release_year": 2014,
  "genre_id": "2"
}
```

### Buscar Filme por ID
```json
{
  "id": "1"
}
```

### Adicionar Ator a Filme
```json
{
  "movie_id": "1",
  "actor_id": "3"
}
```

## 🏛️ Estrutura do Projeto

```
api_gRPC/
├── proto/
│   └── movies.proto          # Definições gRPC
├── src/
│   ├── entities/             # Entidades do domínio
│   │   ├── Movie.ts
│   │   ├── Actor.ts
│   │   ├── Genre.ts
│   │   └── MovieActor.ts
│   ├── datasources/          # Camada de dados
│   │   ├── MovieDataSource.ts
│   │   ├── ActorDataSource.ts
│   │   └── GenreDataSource.ts
│   ├── services/             # Camada de negócio
│   │   ├── MovieService.ts
│   │   ├── ActorService.ts
│   │   └── GenreService.ts
│   ├── handlers/             # Handlers gRPC
│   │   ├── MovieHandler.ts
│   │   ├── ActorHandler.ts
│   │   └── GenreHandler.ts
│   ├── server.ts             # Servidor gRPC
│   ├── client.ts             # Cliente de demonstração
│   └── test-client.ts        # Cliente de testes
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo desenvolvimento
- `npm run build` - Compila o TypeScript
- `npm run start` - Inicia o servidor compilado
- `npm run client` - Executa o cliente de demonstração
- `npm run test` - Executa o cliente de testes

## 📊 Dados Iniciais

O projeto inclui dados simulados para demonstração:

### Filmes
- The Matrix (1999) - Action
- Inception (2010) - Sci-Fi

### Atores
- Keanu Reeves (1964-09-02)
- Leonardo DiCaprio (1974-11-11)
- Marion Cotillard (1975-09-30)

### Gêneros
- Action
- Sci-Fi
- Drama

## 🎯 Características Técnicas

- **Arquitetura Limpa**: Separação clara de responsabilidades
- **TypeScript**: Tipagem estática para maior segurança
- **gRPC**: Comunicação eficiente com Protocol Buffers
- **Injeção de Dependência**: Services recebem datasources
- **Tratamento de Erros**: Códigos gRPC apropriados
- **Dados Simulados**: Arrays em memória para demonstração

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Seu Nome - [@seu-usuario](https://github.com/seu-usuario)

## 🙏 Agradecimentos

- Google gRPC Team
- Node.js Community
- TypeScript Team
