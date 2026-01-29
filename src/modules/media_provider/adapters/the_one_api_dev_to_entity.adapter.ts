import { Effect, Schema } from "effect";
import { TheOneApiMediaResponse } from "../responses/the_one_api_media.response";
import { MediaEntity } from "../../media/entities";
import { MediaType } from "../../media/enums";
import { NotFoundError } from "../../../errors";

export const theOneApiDevToEntityAdapter = (
  data: TheOneApiMediaResponse,
  type: MediaType,
): Effect.Effect<MediaEntity, NotFoundError> =>
  Schema.decodeUnknown(MediaEntity)({
    id: data._id,
    name: data.name,
    type,
  }).pipe(
    Effect.mapError(
      () =>
        new NotFoundError([{ message: `Media of type ${type} not found.` }]),
    ),
  );
