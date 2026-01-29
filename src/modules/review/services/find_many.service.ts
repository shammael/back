import { Effect, Schema } from "effect";
import { NotFoundError, UnknownError } from "../../../errors";
import { DatabaseService } from "../../database/services/database.service";
import { dbToEntityReviewAdapter } from "../adapters/review.adapter";
import { FindManyReviewsDto } from "../dtos";
import { FindManyResponse } from "../responses/find_many.response";

export const findManyReviews = (
  dto: FindManyReviewsDto,
): Effect.Effect<
  FindManyResponse,
  UnknownError | NotFoundError,
  DatabaseService
> =>
  Effect.gen(function* () {
    const db = yield* DatabaseService;

    const args = yield* Schema.decode(FindManyReviewsDto)(dto).pipe(
      Effect.mapError(() => new UnknownError([{ message: "Invalid dto" }])),
    );

    const condition = {};

    const data = yield* db.findMany("Review", {
      where: condition,
      skip: (args.paginate.page - 1) * args.paginate.limit,
      take: args.paginate.limit,
    });
    const count = yield* db.count("Review", {
      where: condition,
    });

    const limit = args.paginate.limit;
    const page = args.paginate.page;
    const totalPages = Math.ceil(count / limit);

    const results = yield* Effect.all(
      data.map((review) => dbToEntityReviewAdapter(review)),
    );

    return {
      totalPages,
      page,
      hasNextPage: totalPages > page,
      hasPrevPage: page > 1,
      limit,
      results,
    };
  });
