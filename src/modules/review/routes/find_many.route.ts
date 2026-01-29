import { Hono } from "hono";
import { Effect } from "effect";
import { ContentfulStatusCode } from "hono/utils/http-status";
import { PrismaDatabaseLayer } from "../../database/layers/database.layer";
import { findManyReviews } from "../services/find_many.service";

const app = new Hono();

app.get(":id", async ({ req, json }) => {
  const program = findManyReviews({
    paginate: {
      page: Number(req.query("page") || 1),
      limit: Number(req.query("limit") || 10),
    },
  }).pipe(
    Effect.provide(PrismaDatabaseLayer),
    Effect.catchTags({
      NotFoundError: (error) =>
        Effect.succeed({
          status: error.code as ContentfulStatusCode,
          body: error.data,
          _tag: "AppError",
        }),
      UnknownError: () =>
        Effect.succeed({
          status: 500 as ContentfulStatusCode,
          body: [{ message: "An unknown error occurred." }],
          _tag: "AppError",
        }),
    }),
  );

  const result = await Effect.runPromise(program);

  if (
    typeof result === "object" &&
    result !== null &&
    "_tag" in result &&
    result._tag === "AppError"
  ) {
    return json(result.body, result.status);
  }

  return json(result);
});

export default app;
