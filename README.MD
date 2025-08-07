# 🏎️ Formula 1 API

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-v20%2B-blue?style=for-the-badge&logo=node.js" alt="Node.js version">
  <img src="https://img.shields.io/badge/TypeScript-v5%2B-blue?style=for-the-badge&logo=typescript" alt="TypeScript version">
  <img src="https://img.shields.io/badge/Fastify-v5%2B-black?style=for-the-badge&logo=fastify" alt="Fastify version">
</p>

API REST em TypeScript construída com **Fastify**, que fornece informações sobre equipes (*teams*) e pilotos (*drivers*) da Fórmula 1. Um projeto simples, modular e escalável, ideal para estudos e portfólio.

---

## 🚀 Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)**: Ambiente de execução JavaScript no servidor.
- **[Fastify](https://www.fastify.dev/)**: Framework web focado em performance e baixo overhead.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript que adiciona tipagem estática.
- **[tsx](https://github.com/esbuild-kit/tsx)**: Executa arquivos TypeScript e ESM de forma rápida para desenvolvimento.
- **[dotenv](https://github.com/motdotla/dotenv)**: Carrega variáveis de ambiente de um arquivo `.env`.
- **@fastify/cors**: Plugin para habilitar CORS.

---

## 🏁 Começando

Siga os passos abaixo para executar o projeto localmente.

### Pré-requisitos

- Node.js (versão 20 ou superior)
- npm (geralmente vem com o Node.js)

### Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/barbaranunesprogrammer/formula1.git
    cd formula1
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um arquivo `.env` na raiz do projeto e adicione a porta desejada.
    ```ini
    PORT=3333
    ```

4.  **Inicie o servidor:**
    - **Modo de desenvolvimento (com hot-reload):**
      ```bash
      npm run dev
      ```
    - **Modo de produção:**
      ```bash
      # Primeiro, compile o projeto
      npm run build

      # Depois, inicie o servidor
      npm start
      ```
    O servidor estará rodando em `http://localhost:3333`.

---

## �️ Endpoints da API

| Método | Rota             | Descrição                          |
| :----- | :--------------- | :--------------------------------- |
| `GET`  | `/teams`         | Lista todas as equipes.            |
| `GET`  | `/drivers`       | Lista todos os pilotos.             |
| `GET`  | `/drivers/:id`   | Busca um piloto específico pelo ID. |

---

## 📁 Estrutura do Projeto
```
src/
├── controller/
│   └── controllers.ts       # Rotas da aplicação
├── repositories/
│   └── repositories.ts      # Dados simulados
├── server.ts                # Configuração principal do servidor
.env                         # Configurações de ambiente
```

---

## 🛡️ Licença
Este projeto está disponível gratuitamente para fins pessoais e educacionais.

---

 🙏 Créditos ao Boilerplate

Este projeto foi iniciado com base no repositório:

[**node-blue-boilerplate** de **Felipe Aguiar**](https://github.com/felipeAguiarCode/node-blue-boilerplate)


---

## 👩‍💻 Autora
Desenvolvido por **Barbara Nunes**
- **GitHub**: @barbaranunesprogrammer
