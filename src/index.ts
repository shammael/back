import { Hono } from "hono";
import mediaRoutes from "./modules/media/routes/default.route";
import reviewRoutes from "./modules/review/routes/default.route";
import { Effect, Exit, Scope } from "effect";
import { PrismaDatabaseLayer } from "./modules/database/layers/database.layer";
import { DatabaseService } from "./modules/database/services/database.service";

const routers = new Hono();
routers.route("/media", mediaRoutes);
routers.route("/review", reviewRoutes);

const app = new Hono();
app.route("/api/v1", routers);

const startApplication = Effect.gen(function* () {
  console.log({ db: process.env.DATABASE_URL });
  const db = yield* DatabaseService;
  yield* db.connect();

  console.log("✅ Conexión exitosa. Iniciando servidor en puerto 3000...");
}).pipe(Effect.provide(PrismaDatabaseLayer));

Effect.runPromise(startApplication).catch((error) => {
  console.error("No se pudo iniciar la aplicación:", error);
  process.exit(1);
});

const shutdown = async () => {
  console.log("\nApagando...");
  process.exit(0);
};

process.on("SIGTERM", (err) => {
  console.log("SIGTERM recibido", err);
});
process.on("SIGINT", shutdown);

export default {
  port: 3000,
  fetch: app.fetch,
};
