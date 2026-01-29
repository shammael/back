import { Duration, Effect, Layer, Schedule } from "effect";
import { SQL, sql } from "bun";
import { DatabaseService } from "../services/database.service";
import { ConnectionError, UnknownError } from "../../../errors";

export let client: SQL;

export const PrismaDatabaseLayer = Layer.scoped(
  DatabaseService,
  Effect.gen(function* () {
    console.log({ client });
    if (!client) {
      client = new SQL(process.env.DATABASE_URL!);
    }

    const retryPolicy = Schedule.recurs(5).pipe(
      Schedule.addDelay(() => Duration.seconds(3)),
    );

    yield* Effect.tryPromise({
      try: async () => {
        await client`SELECT 1`;
        return client;
      },
      catch: (error) => {
        return new UnknownError([
          { message: `Database connection error: ${error}` },
        ]);
      },
    }).pipe(
      Effect.retry(retryPolicy),
      Effect.catchAll((error) =>
        Effect.fail(
          new ConnectionError([
            {
              message: `Unable to connect to the database after several attempts.`,
            },
          ]),
        ),
      ),
    );

    return DatabaseService.of({
      connect: () => Effect.succeed(client),

      disconnect: () => Effect.sync(() => client.close()),

      insert: (table, data) =>
        Effect.tryPromise({
          try: async () => {
            delete data.id;
            const [result] = await sql`
              INSERT INTO ${sql(table)} ${sql(data)}
              RETURNING *
            `;
            return result;
          },
          catch: (error) => {
            console.log({ error });
            return new UnknownError([{ message: `Database error: ${error}` }]);
          },
        }),

      findMany: (table, query) =>
        Effect.tryPromise({
          try: async () => {
            return await sql`
              SELECT * FROM ${sql(table)}
              WHERE ${sql(query)}
            `;
          },
          catch: (error) => new UnknownError([{ message: `Database error` }]),
        }),

      findOne: (table, query) =>
        Effect.tryPromise({
          try: async () => {
            const [result] = await sql`
              SELECT * FROM ${sql(table)}
              WHERE ${sql(query)}
              LIMIT 1
            `;
            return result ?? null;
          },
          catch: (error) => new UnknownError([{ message: `Database error` }]),
        }),
      count: (table, query) =>
        Effect.tryPromise({
          try: async () => {
            const [result] = await sql`
              SELECT COUNT(*) as count FROM ${sql(table)}
              WHERE ${sql(query)}
            `;
            return Number(result.count);
          },
          catch: (error) => new UnknownError([{ message: `Database error` }]),
        }),
    });
  }),
);
