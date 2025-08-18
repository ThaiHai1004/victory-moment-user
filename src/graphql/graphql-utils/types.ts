export type InputMaybe<T> = T | null;

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
type Comparison_Exp<T> = {
  _eq?: InputMaybe<T>;
  _gt?: InputMaybe<T>;
  _gte?: InputMaybe<T>;
  _in?: InputMaybe<T[]>;
  _is_null?: InputMaybe<boolean>;
  _lt?: InputMaybe<T>;
  _lte?: InputMaybe<T>;
  _neq?: InputMaybe<T>;
  _nin?: InputMaybe<T[]>;
};

export type Date_Comparison_Exp = Comparison_Exp<string>;
export type Timestamptz_Comparison_Exp = Comparison_Exp<string>;
export type Timestamp_Comparison_Exp = Comparison_Exp<string>;
export type Boolean_Comparison_Exp = Comparison_Exp<boolean>;
export type Int_Comparison_Exp = Comparison_Exp<number>;
export type Float_Comparison_Exp = Comparison_Exp<number>;

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<string>;
  _gt?: InputMaybe<string>;
  _gte?: InputMaybe<string>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<string>;
  _in?: InputMaybe<string[]>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<string>;
  _is_null?: InputMaybe<boolean>;
  /** does the column match the given pattern */
  _like?: InputMaybe<string>;
  _lt?: InputMaybe<string>;
  _lte?: InputMaybe<string>;
  _neq?: InputMaybe<string>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<string>;
  _nin?: InputMaybe<string[]>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<string>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<string>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<string>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<string>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<string>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<string>;
};

/** column ordering options */
export type Order_By =
  /** in ascending order, nulls last */
  | "asc"
  /** in ascending order, nulls first */
  | "asc_nulls_first"
  /** in ascending order, nulls last */
  | "asc_nulls_last"
  /** in descending order, nulls first */
  | "desc"
  /** in descending order, nulls first */
  | "desc_nulls_first"
  /** in descending order, nulls last */
  | "desc_nulls_last";
