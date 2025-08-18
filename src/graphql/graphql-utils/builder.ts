export class GraphqlBuildWhere<T> {
  public filterParams: T[];

  constructor(params: T[] = []) {
    this.filterParams = params;
  }

  public setDataEq(key: keyof T, value?: string | null): this {
    if (!value) return this;

    this.filterParams.push({
      [key]: { _eq: value },
    } as T);

    return this;
  }

  public setData(param: T): this {
    this.filterParams.push(param);

    return this;
  }

  public build(): { _and: T[] } {
    return {
      _and: this.filterParams.filter(Boolean),
    };
  }
}
