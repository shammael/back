import { Hono } from "hono";
import { Effect } from "effect";
import { ContentfulStatusCode } from "hono/utils/http-status";
import { createReviewService } from "../services";
import { PrismaDatabaseLayer } from "../../database/layers/database.layer";

const app = new Hono();

app.post("", async ({ req, json }) => {
  const program = createReviewService(await req.json()).pipe(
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
