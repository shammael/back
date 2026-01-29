import { Schema } from "effect";
import { ErrorData } from "./error_data.error";

export class UnknownError<T = unknown> {
  readonly _tag = "UnknownError";
  readonly code = 500;

  constructor(
    public readonly data: ErrorData<T>[],
    valueSchema?: Schema.Schema<T>
  ) {
    Schema.decode(Schema.Array(ErrorData(valueSchema ?? Schema.Any)))(data);
  }
}
