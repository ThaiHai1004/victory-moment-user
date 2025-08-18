export type Maybe<T> = T | null | undefined;
export type Identity<T> = T;
export const identity = <T = unknown>(value: T | null | undefined): value is T => {
  return value !== null && value !== undefined;
};

export const isNotEmptyString = (value: unknown): value is string => {
  return Boolean(value) && typeof value === 'string';
};

export const getObjectValue = <Data extends object = object, Value = string>(
  item: Data,
  itemKey: keyof Data | ((item: Data) => Value),
): Value => (typeof itemKey === 'function' ? itemKey(item) : (item[itemKey] as Value));

export function mergeArrayToObject<
  K extends string | number | symbol = string,
  T extends Record<K, unknown> = Record<K, unknown>,
  PK extends string | number = string,
>(obj: Record<string, T>, items: T[], selector: K | ((t: T) => PK)): Record<string, T> {
  if (!items.length) {
    return obj;
  }

  const getPk = typeof selector === 'function' ? selector : (obj: T) => obj[selector] as PK;

  return {
    ...obj,
    ...items.reduce(
      (acc, m) => ({
        ...acc,
        [getPk(m)]: m,
      }),
      {},
    ),
  };
}

export function mergeArray<T = unknown, K = unknown>(
  src: T[] | null | undefined,
  dest: T[] | null | undefined,
  matcher: (item: T) => K,
): T[] {
  if (!src?.length) {
    return dest ?? [];
  }

  if (!dest?.length) {
    return src;
  }

  const map = new Map();
  src.forEach((item) => map.set(matcher(item), item));
  dest.forEach((item) => map.set(matcher(item), item));

  return [...map.values()];
}

/**
 *
 * @param obj The input object
 * @param options Omit options
 * @returns An object without null or undefined properties
 */
export function omitNullFields<V extends object>(
  obj: V,
  options?: {
    deep?: boolean;
  },
): Partial<V> {
  return Object.keys(obj).reduce((acc, k) => {
    const key = k as keyof V;

    if (!identity(obj[key])) {
      return acc;
    }

    if (!options?.deep || typeof obj[key] !== 'object') {
      return {
        ...acc,
        [key]: obj[key],
      };
    }

    if (Array.isArray(obj[key])) {
      return {
        ...acc,
        [key]: (obj[key] as unknown[]).map((childObj) => omitNullFields(childObj as object, options)),
      };
    }

    const childObj = omitNullFields(obj[key] as object, options);

    if (!Object.keys(childObj).length) {
      return acc;
    }

    return {
      ...acc,
      [key]: childObj,
    };
  }, {});
}

export const isUnstrictEqual = (valueA: unknown, valueB: unknown): boolean => {
  const typeValueA = typeof valueA;
  const typeValueB = typeof valueB;
  const identityA = identity(valueA);
  const identityB = identity(valueB);

  if (!identityA && !identityB) {
    return true;
  }

  if (!identityA || !identityB || typeValueA !== typeValueB) {
    return false;
  }

  switch (typeValueA) {
    case 'object':
      if (Array.isArray(valueA)) {
        if (!Array.isArray(valueB)) {
          return false;
        }

        if (valueA.length !== valueB.length) {
          return false;
        }

        if (!valueA.length) {
          return true;
        }

        if (typeof valueA[0] !== 'object') {
          const sortedA = [...valueA].sort();
          const sortedB = [...valueB].sort();

          return sortedA.some((value, index) => value === sortedB[index]);
        }

        if (Array.isArray(valueA[0])) {
          return valueA.every((value, index) => isUnstrictEqual(value, valueB[index]));
        }

        let remainB = valueB;
        const equal = valueA.every((itemA) => {
          const foundIndex = remainB.findIndex((itemB) => isUnstrictEqual(itemA, itemB));

          if (foundIndex === -1) {
            return false;
          }
          remainB = remainB.filter((_, index) => index !== foundIndex);

          return true;
        });

        return equal && remainB.length === 0;
      }

      if (valueA instanceof Date) {
        return valueB instanceof Date && valueA.getTime() === valueB.getTime();
      }

      return Object.entries(valueA as object).every(([key, value]) =>
        isUnstrictEqual(value, (valueB as Record<string, unknown>)[key]),
      );
    default:
      return valueA === valueB;
  }
};

export function formatDataEmpty(data: string) {
  if (data && data === 'empty') {
    return '';
  }

  return data;
}
