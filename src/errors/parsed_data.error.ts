import { Schema } from "effect";
import { ErrorData } from "./error_data.error";

export class ParsedError<T = unknown> {
  readonly _tag = "ParsedError";
  readonly code = 422;

  constructor(
    public readonly data: ErrorData<T>[],
    valueSchema?: Schema.Schema<T>
  ) {
    Schema.decode(Schema.Array(ErrorData(valueSchema ?? Schema.Any)))(data);
  }
}
