import { Schema } from "effect";
import { MediaType } from "../enums";

export const MediaID = Schema.String.pipe(
  Schema.nonEmptyString(),
  Schema.trimmed(),
  Schema.brand(Symbol.for("MediaID")),
  Schema.annotations({
    description: "A unique identifier for a media.",
    identifier: "MediaID",
    example: "Lord of the Rings: The Fellowship of the Ring",
  }),
);

export const MediaEntity = Schema.Struct({
  id: MediaID,
  name: Schema.String.pipe(Schema.nonEmptyString(), Schema.trimmed()),
  type: Schema.Enums(MediaType),
});

export type MediaID = Schema.Schema.Type<typeof MediaID>;

export type MediaEntity = Schema.Schema.Type<typeof MediaEntity>;
