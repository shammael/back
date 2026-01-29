import { Hono } from "hono";
import findByIdRoute from "./find_by_id.route";
import findMediasRoutes from "./find.route";

const app = new Hono();

app.route("/", findByIdRoute);
app.route("/", findMediasRoutes);
export default app;
