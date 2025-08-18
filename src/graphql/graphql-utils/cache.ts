/* eslint-disable @typescript-eslint/no-explicit-any */
import { mergeArray } from "@/utils/data";
import { ApolloCache, ApolloClient, TypePolicies } from "@apollo/client";
import { DocumentNode } from "graphql";
import { alphabetical, get, pick, sort } from "radash";
import { Int_Comparison_Exp, Order_By, String_Comparison_Exp } from "./types";

export type ApolloHookCustomOptions = {
  disableWriteCache?: boolean;
};

export type ApolloModelCacheOptions<PK extends object> = {
  name: string;
  keyFields: (keyof PK)[];
  fragmentDocument: DocumentNode;
  getManyDocument: DocumentNode;
  getByPkDocument: DocumentNode;
};

export type ApolloModelCache<T extends object, PK extends object, K = PK> = {
  name: string;
  keyFields: (keyof PK)[];
  encodePrimaryKey: (item: K | PK) => string;
  decodePrimaryKey: (input: string | null | undefined) => K | null;
  decodePrimaryKeys: (inputs: (string | number | null)[] | null | undefined) => K[];
  buildPrimaryKeyEqBoolExp: (item: T) => Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp>;
  buildPrimaryKeyInBoolExp: (items: T[]) => Record<keyof PK, any> | { _or: Record<keyof PK, any>[] };
  buildPrimaryKeyValues: (item: T) => PK;
  writeQueryGetMany: (
    client: ApolloClient<unknown>,
    variables: Record<string, unknown>,
    data: T[],
    transformFn?: (items: T[]) => T[],
  ) => void;
  writeQueryByPk: (cache: ApolloCache<object>, data: T) => void;
  writeQueryByPks: (cache: ApolloCache<object>, data?: T[]) => void;
  deleteFragmentByPk: (cache: ApolloCache<object>, data: Partial<T>) => void;
  deleteFragmentByPks: (cache: ApolloCache<object>, data?: Partial<T>[]) => void;
};

function buildValueFields<T extends object>(model: Partial<T>, keyFields: (keyof T)[]): unknown[] {
  return keyFields.map((key) => model[key]);
}

function sortQuery<T extends object>(items: readonly T[], variables?: Record<string, unknown>): readonly T[] {
  if (!items.length || !variables) {
    return items;
  }

  const orderBy: Record<string, Order_By> | Record<string, Order_By>[] | undefined =
    get(variables, "order_by") ?? get(variables, "orderBy");

  if (!orderBy) {
    return items;
  }

  const orderByItems = !Array.isArray(orderBy) ? [orderBy] : orderBy;

  return orderByItems
    .flatMap((ord) => Object.keys(ord).map((k) => [k, ord[k]]))
    .reduce((acc, [key]) => {
      const firstPk = get(acc[0], key);

      return typeof firstPk === "number"
        ? sort(acc, (item) => get(item, key))
        : alphabetical(acc, (item) => String(get(item, key)));
    }, items);
}

export const buildApolloCacheId = (name: string, valueFields: unknown[]): string =>
  [name, ...valueFields.map(String)].join(":");

export function createApolloModelCache<T extends object, PK extends object, K = PK>({
  name,
  getManyDocument,
  getByPkDocument,
  fragmentDocument,
  keyFields,
}: ApolloModelCacheOptions<PK>): ApolloModelCache<T, PK, K> {
  const writeQueryGetMany = (client: ApolloClient<unknown>, variables: Record<string, unknown>, data: T[]) => {
    const result = client.readQuery({
      query: getManyDocument,
      variables,
    });

    const newData = mergeArray(get(result, name, []), data, (item) =>
      buildValueFields(item, keyFields).map(String).join(":"),
    );
    client.writeQuery({
      query: getManyDocument,
      variables,
      data: {
        ...result,
        [name]: sortQuery(newData, variables),
      },
    });
  };

  const writeQueryByPk = (cache: ApolloCache<object>, data: any) => {
    const variables = pick(data, keyFields as any);
    cache.writeQuery({
      query: getByPkDocument,
      variables,
      data: {
        [`${name}_by_pk`]: data,
      },
    });

    cache.writeFragment({
      id: buildApolloCacheId(name, Object.values(variables)),
      fragment: fragmentDocument,
      data,
    });
  };

  const writeQueryByPks = (cache: ApolloCache<object>, data?: T[]) => {
    if (!data?.length) {
      return;
    }

    data.forEach((item) => {
      writeQueryByPk(cache, item);
    });
  };

  const deleteFragmentByPk = (cache: ApolloCache<object>, data: Partial<T>) => {
    const values = buildValueFields(data as unknown as T, keyFields);

    if (!values.filter(Boolean).length) {
      return;
    }
    cache.evict({ id: "ROOT_QUERY", fieldName: name });
    cache.evict({ id: buildApolloCacheId(name, values) });
    cache.gc();
  };

  const deleteFragmentByPks = (cache: ApolloCache<object>, data?: Partial<T>[]) => {
    if (!data?.length) {
      return;
    }

    data.forEach((item) => {
      const values = buildValueFields(item as unknown as T, keyFields);

      if (!values.filter(Boolean).length) {
        return;
      }
      cache.evict({ id: buildApolloCacheId(name, values) });
    });
    cache.evict({ id: "ROOT_QUERY", fieldName: name });
    cache.gc();
  };

  const encodePrimaryKey = (item: K | PK) =>
    typeof item === "string"
      ? item
      : keyFields
          .map((key) => {
            const mItem = item as PK;

            return mItem[key] === null || mItem[key] === undefined ? "" : String(mItem[key]);
          })
          .join(":");

  const decodePrimaryKey = (input: string | number | null | undefined): K | null => {
    if (!input) {
      return null;
    }

    if (typeof input === "number" || keyFields.length <= 1) {
      return String(input) as K;
    }

    const values = input.split(":");

    return keyFields.reduce(
      (acc, key, i) => ({
        ...acc,
        [key]: values[i] || null,
      }),
      {},
    ) as K;
  };

  const decodePrimaryKeys = (inputs: (string | number | null)[] | null | undefined): K[] =>
    (inputs ?? []).map(decodePrimaryKey).filter(Boolean) as K[];

  const buildPrimaryKeyEqBoolExp = (item: T): Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp> =>
    keyFields.reduce(
      (acc, key) => ({
        ...acc,
        [key]: {
          _eq: get(item, key as string),
        },
      }),
      {},
    ) as Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp>;

  const buildPrimaryKeyInBoolExp = (
    items: T[],
  ):
    | Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp>
    | {
        _or: Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp>[];
      } =>
    keyFields.length === 1
      ? ({
          [keyFields[0]]: {
            _in: items.map((item) => get(item, keyFields[0] as string)),
          },
        } as unknown as Record<keyof PK, Int_Comparison_Exp | String_Comparison_Exp>)
      : {
          _or: items.map(buildPrimaryKeyEqBoolExp),
        };

  const buildPrimaryKeyValues = (item: T): PK => pick(item, keyFields as unknown as (keyof T)[]) as PK;

  return {
    name,
    keyFields,
    encodePrimaryKey,
    decodePrimaryKey,
    decodePrimaryKeys,
    buildPrimaryKeyEqBoolExp,
    buildPrimaryKeyInBoolExp,
    buildPrimaryKeyValues,
    writeQueryByPk,
    writeQueryByPks,
    writeQueryGetMany,
    deleteFragmentByPk,
    deleteFragmentByPks,
  };
}

export const buildCacheTypePolicies = (models: ApolloModelCache<any, any>[]): TypePolicies =>
  models.reduce(
    (acc, model) => ({
      ...acc,
      [model.name]: model.keyFields,
    }),
    {},
  );
