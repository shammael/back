import { Hono } from "hono";
import { Effect } from "effect";
import { TheOneApiMediaProviderServiceLayer } from "../../media_provider/layers";
import { ContentfulStatusCode } from "hono/utils/http-status";
import { findMediasService } from "../services";

const app = new Hono();

app.get("", async ({ set, req, json }) => {
  const program = findMediasService({
    where: {},
  }).pipe(
    Effect.provide(TheOneApiMediaProviderServiceLayer),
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
