import { Effect } from "effect";
import { FindMediasType } from "../interfaces";
import { MediaEntity } from "../entities";
import { MediaProviderService } from "../../media_provider/services/media_provider.service";
import { NotFoundError, UnknownError } from "../../../errors";

export const findOneMediaService = ({
  where,
}: FindMediasType): Effect.Effect<
  MediaEntity,
  UnknownError | NotFoundError,
  MediaProviderService
> =>
  Effect.gen(function* () {
    const mediaProvider = yield* MediaProviderService;
    const resp = yield* mediaProvider.find({
      where: {
        ...where,
      },
    });

    return resp.medias[0];
  });
