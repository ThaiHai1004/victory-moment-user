/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  ApolloCache,
  DefaultContext,
  FetchMoreQueryOptions,
  LazyQueryExecFunction,
  LazyQueryHookExecOptions,
  MutationFunction,
  MutationFunctionOptions,
  MutationResult,
  ObservableQuery,
  OperationVariables,
  QueryResult,
} from "@apollo/client";

export type WrappedMutationFunction<
  TData = any,
  TVariables = OperationVariables,
  TContext = DefaultContext,
  TCache extends ApolloCache<any> = ApolloCache<any>,
> = (options?: MutationFunctionOptions<TData, TVariables, TContext, TCache> | undefined) => Promise<TData>;

export type WrappedMutationTuple<
  TData = any,
  TVariables = OperationVariables,
  TContext = DefaultContext,
  TCache extends ApolloCache<any> = ApolloCache<any>,
> = [(options?: MutationFunctionOptions<TData, TVariables, TContext, TCache>) => Promise<TData>, MutationResult<TData>];

export type WrappedLazyQueryExecFunction<TData, TVariables extends OperationVariables> = (
  options?: Partial<LazyQueryHookExecOptions<TData, TVariables>>,
) => Promise<TData>;

export type WrappedLazyQueryResultTuple<TData, TVariables extends OperationVariables> = [
  WrappedLazyQueryExecFunction<TData, TVariables>,
  QueryResult<TData, TVariables>,
];

export function withLazyQuery<TData = any, TVariables extends OperationVariables = OperationVariables>(
  fn: LazyQueryExecFunction<TData, TVariables>,
): WrappedLazyQueryExecFunction<TData, TVariables> {
  return (options) =>
    fn(options).then((result) => {
      if (result.error) {
        return Promise.reject(result.error);
      }

      return result.data as TData;
    });
}

export type WrappedFetchMoreFunction<TFetchData = any, TFetchVars extends OperationVariables = OperationVariables> = (
  fetchMoreOptions: FetchMoreQueryOptions<TFetchVars, TFetchData> & {
    updateQuery?: (
      previousQueryResult: TFetchData,
      options: {
        fetchMoreResult: TFetchData;
        variables: TFetchVars;
      },
    ) => TFetchData;
  },
) => Promise<TFetchData>;

export function withMutation<
  TData = any,
  TVariables = OperationVariables,
  TContext = DefaultContext,
  TCache extends ApolloCache<any> = ApolloCache<any>,
>(
  fn: MutationFunction<TData, TVariables, TContext, TCache>,
): WrappedMutationFunction<TData, TVariables, TContext, TCache> {
  return (options) =>
    fn(options).then((result) => {
      if (result.errors?.length) {
        return Promise.reject(result.errors);
      }

      return result.data as TData;
    });
}

export function withFetchMore<TData = any, TVariables extends OperationVariables = OperationVariables>(
  fn: ObservableQuery<TData, TVariables>["fetchMore"],
): WrappedFetchMoreFunction<TData, TVariables> {
  return (options) =>
    fn(options as any).then((result) => {
      if (result.errors?.length) {
        return Promise.reject(result.errors);
      }

      return result.data;
    });
}
