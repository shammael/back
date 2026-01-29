import { Hono } from "hono";
import { Effect, Schema } from "effect";
import { findOneMediaService } from "../services/find_one.service";
import { TheOneApiMediaProviderServiceLayer } from "../../media_provider/layers";
import { MediaID } from "../entities";
import { ContentfulStatusCode } from "hono/utils/http-status";

const app = new Hono();

app.get(":id", async ({ set, req, json }) => {
  const program = Schema.decodeUnknown(MediaID)(req.param("id")).pipe(
    Effect.flatMap((id) =>
      findOneMediaService({
        where: { id },
      }),
    ),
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
      ParseError: (error) =>
        Effect.succeed({
          status: 400 as ContentfulStatusCode,
          body: [{ message: "Invalid media ID provided." }],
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
