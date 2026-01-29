import { Effect } from "effect";
import { Review } from "../../../generated/prisma/browser";
import { Prisma } from "../../../generated/prisma/client";
import { ModelName } from "../../../generated/prisma/internal/prismaNamespace";
import { ConnectionError, UnknownError } from "../../../errors";

export interface DbModels {
  Review: Review;
}

export interface IDatabaseService<TModels, TModelName extends keyof TModels> {
  connect(): Effect.Effect<void, ConnectionError>;
  disconnect(): Effect.Effect<void>;
  insert<K extends TModelName>(
    table: K,
    data: Partial<TModels[K]>,
  ): Effect.Effect<TModels[K], UnknownError>;
  findOne<K extends TModelName>(
    table: K,
    query: Partial<TModels[K]>,
  ): Effect.Effect<TModels[K] | null, UnknownError>;
  findMany<K extends TModelName>(
    table: K,
    query: Partial<TModels[K]>,
  ): Effect.Effect<TModels[K][], UnknownError>;

  count<K extends TModelName>(
    table: K,
    query: Partial<TModels[K]>,
  ): Effect.Effect<number, UnknownError>;
}

export interface IPrismaDatabaseService extends IDatabaseService<
  DbModels,
  ModelName
> {
  connect(): Effect.Effect<void, ConnectionError>;
  disconnect(): Effect.Effect<void>;
  insert<T extends ModelName>(
    table: T,
    data: Prisma.TypeMap["model"][T]["operations"]["create"]["args"]["data"],
  ): Effect.Effect<Prisma.TypeMap["model"][T]["fields"], UnknownError>;
  findOne<T extends ModelName>(
    table: T,
    query: Prisma.TypeMap["model"][T]["operations"]["findFirst"]["args"],
  ): Effect.Effect<Prisma.TypeMap["model"][T]["fields"] | null, UnknownError>;
  findMany<T extends ModelName>(
    table: T,
    query: Partial<
      Prisma.TypeMap["model"][T]["operations"]["findMany"]["args"]
    >,
  ): Effect.Effect<Prisma.TypeMap["model"][T]["fields"][], UnknownError>;
  count<T>(
    table: ModelName,
    query: Partial<T>,
  ): Effect.Effect<number, UnknownError>;
}

// export type IPrismaDatabaseService = IDatabaseService<DbModels, ModelName>;
