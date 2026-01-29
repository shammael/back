import { Effect } from "effect";
import { MediaEntity } from "../entities";
import { NotFoundError, UnknownError } from "../../../errors";
import { FindOneType } from "../../../types/find_one.type";
import { StrictPick } from "../../../types/utils.type";
import { MediaType } from "../enums";
import { FindMediasResponse } from "../responses";

export type FindMediasType = FindOneType<
  Partial<
    StrictPick<MediaEntity, "id"> & {
      type: MediaType.MOVIE;
    }
  >
>;

export interface IMediaProvider {
  find(
    args: FindMediasType,
  ): Effect.Effect<FindMediasResponse, UnknownError | NotFoundError>;
}
