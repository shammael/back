import { Context } from "effect";
import { IMediaProvider } from "../../media/interfaces";

export class MediaProviderService extends Context.Tag("MediaProviderService")<
  MediaProviderService,
  IMediaProvider
>() {}
