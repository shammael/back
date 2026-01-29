import { Schema } from "effect";
import { MediaID } from "../../media/entities";

export const CreateReviewDTO = Schema.Struct({
  mediaID: MediaID,
  rating: Schema.Number,
  comment: Schema.String,
});

export type CreateReviewDTO = Schema.Schema.Type<typeof CreateReviewDTO>;
