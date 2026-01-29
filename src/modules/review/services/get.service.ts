import { Effect, Schema } from "effect";
import { NotFoundError, UnknownError } from "../../../errors";
import { CreateReviewDTO } from "../dtos";
import { ReviewEntity, ReviewID } from "../entities/review.entity";
import { DatabaseService } from "../../database/services/database.service";
import { dbToEntityReviewAdapter } from "../adapters/review.adapter";

export const getReviewService = (
  id: string,
): Effect.Effect<ReviewEntity, UnknownError | NotFoundError, DatabaseService> =>
  Effect.gen(function* () {
    const db = yield* DatabaseService;

    const reviewID = yield* Schema.decode(ReviewID)(id).pipe(
      Effect.mapError(
        () => new UnknownError([{ message: "Invalid review ID" }]),
      ),
    );

    const review = yield* db.findOne("Review", { where: { id: reviewID } });

    const res = yield* dbToEntityReviewAdapter(review!);

    return res;
  });
