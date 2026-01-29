import { Schema } from "effect";
import { MediaID } from "../../media/entities";

export const ReviewID = Schema.String.pipe(
  Schema.nonEmptyString(),
  Schema.trimmed(),
  Schema.brand(Symbol.for("ReviewID")),
  Schema.annotations({
    description: "A unique identifier for a review.",
    identifier: "ReviewID",
    example: "343256645634543532453",
  }),
);

export const ReviewEntity = Schema.Struct({
  rating: Schema.Number,
  comment: Schema.String,
  mediaID: MediaID,
  createdAt: Schema.Date,
  updatedAt: Schema.Date,
  id: ReviewID,
});

export type ReviewEntity = Schema.Schema.Type<typeof ReviewEntity>;
