import { Effect, Schema } from "effect";
import { NotFoundError, UnknownError } from "../../../errors";
import { CreateReviewDTO } from "../dtos";
import { ReviewEntity, ReviewID } from "../entities/review.entity";
import { DatabaseService } from "../../database/services/database.service";
import { dbToEntityReviewAdapter } from "../adapters/review.adapter";

export const createReviewService = (
  dto: CreateReviewDTO,
): Effect.Effect<ReviewEntity, UnknownError | NotFoundError, DatabaseService> =>
  Effect.gen(function* () {
    const db = yield* DatabaseService;

    const body = yield* Schema.decode(CreateReviewDTO)(dto).pipe(
      Effect.mapError(
        () => new UnknownError([{ message: "Invalid review data" }]),
      ),
    );

    const mediaID = yield* Schema.decode(ReviewID)(body.mediaID).pipe(
      Effect.mapError(
        () => new UnknownError([{ message: "Invalid media ID" }]),
      ),
    );

    const newReview = yield* db.insert("Review", {
      media_id: mediaID,
      comment: body.comment,
      rating: body.rating,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const res = yield* dbToEntityReviewAdapter(newReview);

    return res;
  });
