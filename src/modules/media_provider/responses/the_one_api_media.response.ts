import { Schema } from "effect/index";

export const TheOneApiMediaResponse = Schema.Struct({
  _id: Schema.String,
  name: Schema.String,
  runtimeInMinutes: Schema.Number,
  budgetInMillions: Schema.Number,
  boxOfficeRevenueInMillions: Schema.Number,
  academyAwardNominations: Schema.Number,
  academyAwardWins: Schema.Number,
  rottenTomatoesScore: Schema.Number,
});

export type TheOneApiMediaResponse = Schema.Schema.Type<
  typeof TheOneApiMediaResponse
>;

export const FindTheOneApiMediaResponse = Schema.Struct({
  docs: Schema.Array(TheOneApiMediaResponse),
  total: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  offset: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  page: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  pages: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
  limit: Schema.Number.pipe(Schema.nonNegative(), Schema.int()),
});
export type FindTheOneApiMediaResponse = Schema.Schema.Type<
  typeof FindTheOneApiMediaResponse
>;
