import { Context } from "effect";
import { IPrismaDatabaseService } from "../interfaces/database.inteface";

export class DatabaseService extends Context.Tag("DatabaseService")<
  DatabaseService,
  IPrismaDatabaseService
>() {}
