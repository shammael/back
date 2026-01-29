import { Schema } from "effect";
import { MediaEntity } from "../entities";

export const FindMediasResponse = Schema.Struct({
  medias: Schema.Array(MediaEntity),
  total: Schema.Number,
  page: Schema.Number,
  limit: Schema.Number,
});

export type FindMediasResponse = Schema.Schema.Type<typeof FindMediasResponse>;
