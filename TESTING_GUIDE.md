# 🧪 Guia de Testes - API gRPC

### **1. 🚀 Postman**

#### **Passo a Passo:**

1. **Abrir Postman**
2. **Criar nova requisição**
3. **Selecionar "gRPC"**
4. **URL**: `localhost:50051`
5. **Importar arquivo**: `proto/movies.proto`
6. **Selecionar serviço**: `movies.MovieService`
7. **Escolher método**: `ListMovies`
8. **Clicar "Invoke"**

#### **Exemplos de Testes no Postman:**

**Listar Filmes:**

```
Serviço: movies.MovieService
Método: ListMovies
Parâmetros: {} (vazio)
```

**Buscar Filme:**

```
Serviço: movies.MovieService
Método: GetMovie
Parâmetros: {"id": "1"}
```

**Criar Filme:**

```
Serviço: movies.MovieService
Método: CreateMovie
Parâmetros: {
  "title": "Avatar",
  "release_year": 2009,
  "genre_id": "2"
}
```

### **2. 🔧 grpcurl (CLI)**

#### **Instalação:**

```bash
# Windows (via Chocolatey)
choco install grpcurl

# Ou baixar binário:
# https://github.com/fullstorydev/grpcurl/releases
```

#### **Comandos Básicos:**

```bash
# Listar serviços
grpcurl -plaintext localhost:50051 list

# Listar métodos de um serviço
grpcurl -plaintext localhost:50051 list movies.MovieService

# Testar endpoint
grpcurl -plaintext -d '{}' localhost:50051 movies.MovieService/ListMovies
```

#### **Exemplos Práticos:**

```bash
# Listar filmes
grpcurl -plaintext -d '{}' localhost:50051 movies.MovieService/ListMovies

# Buscar filme
grpcurl -plaintext -d '{"id": "1"}' localhost:50051 movies.MovieService/GetMovie

# Criar filme
grpcurl -plaintext -d '{"title": "Avatar", "release_year": 2009, "genre_id": "2"}' localhost:50051 movies.MovieService/CreateMovie

# Listar atores
grpcurl -plaintext -d '{}' localhost:50051 movies.ActorService/ListActors

# Criar ator
grpcurl -plaintext -d '{"name": "Brad Pitt", "birth_date": "1963-12-18"}' localhost:50051 movies.ActorService/CreateActor

# Listar gêneros
grpcurl -plaintext -d '{}' localhost:50051 movies.GenreService/ListGenres
```

### **3. 🎨 BloomRPC (Interface Gráfica)**

#### **Download e Instalação:**

1. **GitHub**: https://github.com/uw-labs/bloomrpc
2. **Download**: Versão para Windows
3. **Instalar**

#### **Como Usar:**

1. **Abrir BloomRPC**
2. **Importar**: Arrastar `proto/movies.proto`
3. **Conectar**: `localhost:50051`
4. **Selecionar serviço e método**
5. **Preencher parâmetros**
6. **Clicar "Play"**

### **4. 📱 Insomnia**

#### **Passo a Passo:**

1. **Abrir Insomnia**
2. **Criar novo documento**
3. **Selecionar "gRPC Request"**
4. **Importar**: `proto/movies.proto`
5. **URL**: `localhost:50051`
6. **Testar métodos**

### **5. 🚀 Evans (CLI Interativo)**

#### **Instalação:**

```bash
# Windows
choco install evans

# Ou baixar:
# https://github.com/ktr0731/evans/releases
```

#### **Uso:**

```bash
# Conectar
evans --host localhost --port 50051 --reflection

# Dentro do Evans:
call ListMovies
call GetMovie
# Digite os parâmetros quando solicitado
```

## 🎯 **Comparação: REST vs gRPC**

| Aspecto       | REST (Postman)         | gRPC                             |
| ------------- | ---------------------- | -------------------------------- |
| **Protocolo** | HTTP/1.1               | HTTP/2                           |
| **Formato**   | JSON                   | Protocol Buffers                 |
| **URLs**      | `/api/movies`          | `movies.MovieService/ListMovies` |
| **Métodos**   | GET, POST, PUT, DELETE | Métodos customizados             |
| **Teste**     | Postman tradicional    | Postman gRPC, grpcurl, BloomRPC  |

## 🚀 **Testando API**

### **1. Iniciar Servidor:**

```bash
npm run dev
```

### **2. Testar com Postman:**

- Importar `proto/movies.proto`
- Conectar em `localhost:50051`
- Testar métodos

### **3. Testar com grpcurl:**

```bash
grpcurl -plaintext -d '{}' localhost:50051 movies.MovieService/ListMovies
```

### **4. Testar com Cliente Node.js:**

```bash
npm run test
```
