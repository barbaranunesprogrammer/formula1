import { FastifyInstance } from "fastify";
import { drivers, teams } from "../repositories/repositories";

interface DriverParams {
  id: string;
}

async function serverRoutes(server: FastifyInstance) {
  server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);
    return teams;
  });

  server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);
    return drivers;
  });

  server.get<{ Params: DriverParams }>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver não encontrado" };
    } else {
      response.type("application/json").code(200);
      return driver;
    }
  });
}

export { serverRoutes };
