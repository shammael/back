import { Hono } from "hono";
import createReview from "./create.route";
import getReview from "./get.route";
import findManyReviews from "./find_many.route";

const app = new Hono();

app.route("/", createReview);
app.route(":id", getReview);
app.route("/", findManyReviews);

export default app;
