import { Effect, Layer, Schema } from "effect/index";
import { MediaProviderService } from "../services/media_provider.service";
import { UnknownError, NotFoundError } from "../../../errors";
import { FindTheOneApiMediaResponse } from "../responses/the_one_api_media.response";
import { theOneApiDevToEntityAdapter } from "../adapters/the_one_api_dev_to_entity.adapter";
import { MediaType } from "../../media/enums";
import { FindMediasResponse } from "../../media/responses";

export const TheOneApiMediaProviderServiceLayer = Layer.effect(
  MediaProviderService,
  Effect.gen(function* () {
    const apiUrl = process.env.THE_ONE_API_URL;
    const apiToken = process.env.ONE_DEV_TOKEN;

    if (!apiUrl || !apiToken) {
      return yield* Effect.fail(
        new UnknownError([{ message: "Missing API configuration" }]),
      );
    }

    return {
      find(
        args,
      ): Effect.Effect<FindMediasResponse, UnknownError | NotFoundError> {
        return Effect.gen(function* () {
          const type = args.where.type ?? MediaType.MOVIE;
          const url = `${apiUrl}/${type.toLowerCase()}/${args.where.id ?? ""}`;

          const resp = yield* Effect.tryPromise({
            try: (signal) =>
              fetch(url, {
                headers: {
                  Authorization: `Bearer ${apiToken}`,
                  "Content-Type": "application/json",
                },
                signal,
              }),
            catch: () =>
              new UnknownError([
                { message: "Error al hacer la solicitud a The One API" },
              ]),
          }).pipe(Effect.timeout("10 seconds"));
          if (!resp.ok) {
            if (resp.status === 404) {
              return yield* Effect.fail(
                new NotFoundError([{ message: `Media no encontrado` }]),
              );
            }
            return yield* Effect.fail(
              new UnknownError([{ message: `API error ${resp.status}` }]),
            );
          }

          const rawResponse = yield* Effect.tryPromise({
            try: () => resp.json(),
            catch: () => new UnknownError([{ message: "Invalid JSON" }]),
          });

          const validatedResponse = yield* Schema.decodeUnknown(
            FindTheOneApiMediaResponse,
          )(rawResponse).pipe(
            Effect.mapError((err) => {
              return new UnknownError([{ message: "Invalid response schema" }]);
            }),
          );

          const medias = yield* Effect.all(
            validatedResponse.docs.map((data) =>
              theOneApiDevToEntityAdapter(data, type),
            ),
            { concurrency: "unbounded" },
          );

          return {
            medias,
            total: validatedResponse.total,
            page: validatedResponse.page,
            limit: validatedResponse.limit,
          };
        }).pipe(
          Effect.catchTag("TimeoutException", () =>
            Effect.fail(
              new UnknownError([{ message: "Peticion cancelada por timeout" }]),
            ),
          ),
        );
      },
    };
  }),
);
