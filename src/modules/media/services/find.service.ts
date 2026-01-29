import { Effect } from "effect";
import { FindMediasType } from "../interfaces";
import { MediaProviderService } from "../../media_provider/services/media_provider.service";
import { NotFoundError, UnknownError } from "../../../errors";
import { FindMediasResponse } from "../responses";

export const findMediasService = ({
  where,
}: FindMediasType): Effect.Effect<
  FindMediasResponse,
  UnknownError | NotFoundError,
  MediaProviderService
> =>
  Effect.gen(function* () {
    const mediaProvider = yield* MediaProviderService;
    const resp = yield* mediaProvider.find({
      where: {},
    });

    // const db = yield* DatabaseService;

    // const reviwDB = yield* db.findOne("Review", {
    //   where: {
    //     id: "some-id",
    //   },
    // });

    // reviwDB.

    return resp;
  });
