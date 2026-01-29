import { Schema } from "effect";
import { ErrorData } from "./error_data.error";

export class NotFoundError<T = unknown> {
  readonly _tag = "NotFoundError";
  readonly code = 404;

  constructor(
    public readonly data: ErrorData<T>[],
    valueSchema?: Schema.Schema<T>,
  ) {
    Schema.decode(Schema.Array(ErrorData(valueSchema ?? Schema.Any)))(data);
  }
}
