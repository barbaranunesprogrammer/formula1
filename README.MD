# 🏎 Formula1 API

API REST em TypeScript construída com **Fastify**, que fornece informações sobre equipes (*teams*) e pilotos (*drivers*) da Fórmula 1. Projeto simples, modular e escalável.

---

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Fastify](https://www.fastify.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [dotenv](https://github.com/motdotla/dotenv)
- [@fastify/cors](https://github.com/fastify/fastify-cors)

---

## ⚙️ Como Executar o Projeto

### 1. Clone o repositório
```bash
git clone https://github.com/barbaranunesprogrammer/formula1.git
cd formula1
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:
```ini
PORT=3333
```

### 4. Inicie o servidor
Para iniciar em modo de desenvolvimento:
```bash
npm run dev
```

Ou, para rodar a versão de produção (após compilação):
```bash
npm run build
npm start
```

---

## 📌 Endpoints Disponíveis

- `GET /teams` — Lista todas as equipes.
- `GET /drivers` — Lista todos os pilotos.
- `GET /drivers/:id` — Busca um piloto específico pelo ID.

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

**node-blue-boilerplate** de **Felipe Aguiar**.

---

## 👩‍💻 Autora
Desenvolvido por **Barbara Nunes**
- **GitHub**: @barbaranunesprogrammer