import { Effect, Schema } from "effect";
import { MediaID } from "../../media/entities";
import { NotFoundError } from "../../../errors";
import { ReviewEntity } from "../entities/review.entity";
import { ReviewFieldRefs } from "../../../generated/prisma/models";

export const dbToEntityReviewAdapter = (
  data: ReviewFieldRefs,
): Effect.Effect<ReviewEntity, NotFoundError> => {
  console.log({ data });
  return Schema.decode(ReviewEntity)({
    id: data.id,
    comment: data.comment,
    rating: data.rating,
    mediaID: data.media_id,
    createdAt: data.created_at.toISOString(),
    updatedAt: data.updated_at.toISOString(),
  }).pipe(
    Effect.mapError((err) => {
      console.log({ err });
      return new NotFoundError([{ message: `Review not found` }]);
    }),
  );
};
