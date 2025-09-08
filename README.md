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
- Ryan Gosling (1980-11-12)

### Gêneros

- Action
- Sci-Fi
- Drama
