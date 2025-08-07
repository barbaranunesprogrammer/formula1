import fastify from "fastify";
import cors from "@fastify/cors";
import { serverRoutes } from "./controller/controllers";
import dotenv from "dotenv";


export const server = fastify({ logger: true });
 
dotenv.config(); // ← Carrega as variáveis do .env
const PORT = Number(process.env.PORT) || 3333; // ← Usa a variável de ambiente ou a porta 3333 como padrão

// Habilita CORS para todas as origens
server.register(cors, { origin: '*' });

// Registra as rotas do controller
serverRoutes(server); 

// Inicializa o servidor
server.listen({ port: PORT }, () => {
  console.log(`Server initialized on port ${PORT}`);
});
