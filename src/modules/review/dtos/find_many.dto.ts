import { Schema } from "effect";

export const FindManyReviewsDto = Schema.Struct({
  paginate: Schema.Struct({
    page: Schema.Number,
    limit: Schema.Number,
  }),
});

export type FindManyReviewsDto = Schema.Schema.Type<typeof FindManyReviewsDto>;
