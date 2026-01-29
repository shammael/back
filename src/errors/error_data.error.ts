import { Schema } from "effect";

export const ErrorData = <T>(valueSchema?: Schema.Schema<T>) =>
  Schema.Struct({
    message: Schema.String,
    field: Schema.optional(Schema.String),
    value: Schema.optional(valueSchema ?? Schema.Any),
  });

export type ErrorData<T> = Schema.Schema.Type<ReturnType<typeof ErrorData<T>>>;
