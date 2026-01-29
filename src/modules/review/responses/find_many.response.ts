import { Schedule, Schema } from "effect";

export const FindManyResponse = Schema.Struct({
  limit: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  page: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  totalPages: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  hasNextPage: Schema.Boolean,
  hasPrevPage: Schema.Boolean,
  results: Schema.Array(Schema.Any),
});

export type FindManyResponse = Schema.Schema.Type<typeof FindManyResponse>;
