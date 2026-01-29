import { Schema } from "effect";
import { ErrorData } from "./error_data.error";

export class ConnectionError<T = unknown> {
  readonly _tag = "ConnectionError";
  readonly code = 999;

  constructor(
    public readonly data: ErrorData<T>[],
    valueSchema?: Schema.Schema<T>,
  ) {
    Schema.decode(Schema.Array(ErrorData(valueSchema ?? Schema.Any)))(data);
  }
}
