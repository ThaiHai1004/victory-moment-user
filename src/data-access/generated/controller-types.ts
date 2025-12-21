export type Maybe<T> = T | null | undefined;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  date: { input: string; output: string; }
  inet: { input: string; output: string; }
  json: { input: any; output: any; }
  jsonb: { input: any; output: any; }
  numeric: { input: number; output: number; }
  timestamptz: { input: string; output: string; }
  uuid: { input: string; output: string; }
};

export type AdminUpsertAwardTagInput = {
  awardId: Scalars['uuid']['input'];
  tags: Array<AwardTagInput>;
};

export type ApproveClaimRequestInput = {
  reason?: InputMaybe<Scalars['String']['input']>;
  requestId: Scalars['uuid']['input'];
  type: Scalars['String']['input'];
};

export type Award = {
  __typename?: 'Award';
  awardTags?: Maybe<Array<AwardTag>>;
  id: Scalars['uuid']['output'];
  name?: Maybe<Scalars['String']['output']>;
  receiverName?: Maybe<Scalars['String']['output']>;
};

export type AwardInput = {
  fileName: Scalars['String']['input'];
  imageHeight?: InputMaybe<Scalars['Float']['input']>;
  imageUrl: Scalars['String']['input'];
  imageWidth?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  receiverName: Scalars['String']['input'];
};

export type AwardTag = {
  __typename?: 'AwardTag';
  awardId: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  tagId?: Maybe<Scalars['uuid']['output']>;
};

export type AwardTagInput = {
  name: Scalars['String']['input'];
  tagId?: InputMaybe<Scalars['uuid']['input']>;
};

export type BlockUserInput = {
  id: Scalars['uuid']['input'];
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type Boolean_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
  _gt?: InputMaybe<Scalars['Boolean']['input']>;
  _gte?: InputMaybe<Scalars['Boolean']['input']>;
  _in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Boolean']['input']>;
  _lte?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['Boolean']['input']>;
  _nin?: InputMaybe<Array<Scalars['Boolean']['input']>>;
};

export type ChangeSystemUserPasswordInput = {
  id: Scalars['uuid']['input'];
  password: Scalars['String']['input'];
};

export type ClaimAwardInput = {
  awardId: Scalars['uuid']['input'];
};

export type CreateOrderInput = {
  address: Scalars['String']['input'];
  awardUploading?: InputMaybe<Scalars['Boolean']['input']>;
  brandName: Scalars['String']['input'];
  code: Scalars['String']['input'];
  customerName: Scalars['String']['input'];
  deliveryDate: Scalars['date']['input'];
  designCode: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  purchaserName: Scalars['String']['input'];
  saleDate: Scalars['date']['input'];
  sellerName: Scalars['String']['input'];
  year: Scalars['String']['input'];
};

export type CreateOrderOutput = {
  __typename?: 'CreateOrderOutput';
  id: Scalars['uuid']['output'];
};

export type CreatePostInput = {
  awardId: Scalars['uuid']['input'];
  caption: Scalars['String']['input'];
  media?: InputMaybe<Array<InputMaybe<ReferenceFile>>>;
  privacyId: Scalars['String']['input'];
};

export type CreateSystemUserInput = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  roleId: Scalars['String']['input'];
};

export type DeleteAwardInput = {
  id: Scalars['uuid']['input'];
};

export type DeleteOrderInput = {
  id: Scalars['uuid']['input'];
};

export type DeletePostInput = {
  id: Scalars['uuid']['input'];
};

export type DeleteSystemUserInput = {
  id: Scalars['uuid']['input'];
};

export type DeleteUserInput = {
  id: Scalars['uuid']['input'];
};

export type DurationFilter =
  | 'all'
  | 'last_week'
  | 'this_week'
  | 'today'
  | 'yesterday';

export type EditPostInput = {
  caption?: InputMaybe<Scalars['String']['input']>;
  media?: InputMaybe<Array<InputMaybe<ReferenceFile>>>;
  postId: Scalars['uuid']['input'];
  privacyId?: InputMaybe<Scalars['String']['input']>;
};

export type FilterNewFeed = {
  duration?: InputMaybe<DurationFilter>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
};

export type GenerateAiStoryInput = {
  awardId: Scalars['uuid']['input'];
  lang?: InputMaybe<Scalars['String']['input']>;
  request: Scalars['String']['input'];
};

export type GenerateAiStoryOutput = {
  __typename?: 'GenerateAIStoryOutput';
  content: Scalars['String']['output'];
};

export type GetAwardFromSlugInput = {
  slug: Scalars['String']['input'];
};

export type GetAwardFromSlugResponse = {
  __typename?: 'GetAwardFromSlugResponse';
  awardDeleted?: Maybe<Scalars['Boolean']['output']>;
  awardId?: Maybe<Scalars['uuid']['output']>;
  receiverDeleted?: Maybe<Scalars['Boolean']['output']>;
  receiverId?: Maybe<Scalars['uuid']['output']>;
};

export type ImportAwardManyInput = {
  awards: Array<InputMaybe<AwardInput>>;
  orderId: Scalars['uuid']['input'];
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type Int_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
  _nin?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type MediaFile = {
  __typename?: 'MediaFile';
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type MessageResponse = {
  __typename?: 'MessageResponse';
  message: Scalars['String']['output'];
};

export type ModifyPostRequestInput = {
  postId: Scalars['uuid']['input'];
};

export type PostResponse = {
  __typename?: 'PostResponse';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  award?: Maybe<Award>;
  awardId: Scalars['uuid']['output'];
  awardImageUrl: Scalars['String']['output'];
  awardName: Scalars['String']['output'];
  caption: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  displayName: Scalars['String']['output'];
  duration: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  media?: Maybe<Array<Maybe<MediaFile>>>;
  privacy: Scalars['String']['output'];
  privacyId: Scalars['String']['output'];
  sharingUrl: Scalars['String']['output'];
  userId: Scalars['uuid']['output'];
};

export type ReferenceFile = {
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Float']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type RemoveAwardFromCornerInput = {
  awardId: Scalars['uuid']['input'];
};

export type RequestClaimAwardInput = {
  awardId: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  photos: Array<InputMaybe<ReferenceFile>>;
  reUp?: InputMaybe<Scalars['Boolean']['input']>;
};

export type RequestEmailNewPasswordInput = {
  email: Scalars['String']['input'];
};

export type SignedUrl = {
  __typename?: 'SignedURL';
  download?: Maybe<Scalars['String']['output']>;
  object?: Maybe<Scalars['String']['output']>;
  upload?: Maybe<Scalars['String']['output']>;
};

export type SignedUrlInput = {
  objects?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type SignedUrlOutput = {
  __typename?: 'SignedURLOutput';
  urls?: Maybe<Array<Maybe<SignedUrl>>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['String']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAwardInput = {
  fileName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['uuid']['input'];
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  receiverName?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateMeInput = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstLoginAt?: InputMaybe<Scalars['date']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<UserSetting>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateOrderInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  customerName?: InputMaybe<Scalars['String']['input']>;
  deliveryDate?: InputMaybe<Scalars['date']['input']>;
  designCode?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['uuid']['input'];
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  purchaserName?: InputMaybe<Scalars['String']['input']>;
  saleDate?: InputMaybe<Scalars['date']['input']>;
  sellerName?: InputMaybe<Scalars['String']['input']>;
  year?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSystemUserInput = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['uuid']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstLoginAt?: InputMaybe<Scalars['date']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['uuid']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
};

export type UpsertTagInput = {
  action: Scalars['String']['input'];
  data: UpsertTagInputData;
};

export type UpsertTagInputData = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type UpsertUserAwardTagInput = {
  awardReceiverId: Scalars['uuid']['input'];
  tags: Array<AwardTagInput>;
};

export type UserSetting = {
  language?: InputMaybe<Scalars['String']['input']>;
  notificationEnabled?: InputMaybe<Scalars['Boolean']['input']>;
};

/** columns and relationships of "auth_method" */
export type Auth_Method = {
  __typename?: 'auth_method';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

/** aggregated selection of "auth_method" */
export type Auth_Method_Aggregate = {
  __typename?: 'auth_method_aggregate';
  aggregate?: Maybe<Auth_Method_Aggregate_Fields>;
  nodes: Array<Auth_Method>;
};

/** aggregate fields of "auth_method" */
export type Auth_Method_Aggregate_Fields = {
  __typename?: 'auth_method_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Auth_Method_Max_Fields>;
  min?: Maybe<Auth_Method_Min_Fields>;
};


/** aggregate fields of "auth_method" */
export type Auth_Method_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Auth_Method_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "auth_method". All fields are combined with a logical 'AND'. */
export type Auth_Method_Bool_Exp = {
  _and?: InputMaybe<Array<Auth_Method_Bool_Exp>>;
  _not?: InputMaybe<Auth_Method_Bool_Exp>;
  _or?: InputMaybe<Array<Auth_Method_Bool_Exp>>;
  id?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "auth_method" */
export type Auth_Method_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'auth_method_pkey';

/** input type for inserting data into table "auth_method" */
export type Auth_Method_Insert_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Auth_Method_Max_Fields = {
  __typename?: 'auth_method_max_fields';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Auth_Method_Min_Fields = {
  __typename?: 'auth_method_min_fields';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "auth_method" */
export type Auth_Method_Mutation_Response = {
  __typename?: 'auth_method_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Auth_Method>;
};

/** on_conflict condition type for table "auth_method" */
export type Auth_Method_On_Conflict = {
  constraint: Auth_Method_Constraint;
  update_columns?: Array<Auth_Method_Update_Column>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};

/** Ordering options when selecting data from "auth_method". */
export type Auth_Method_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** primary key columns input for table: auth_method */
export type Auth_Method_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** select columns of table "auth_method" */
export type Auth_Method_Select_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

/** input type for updating data in table "auth_method" */
export type Auth_Method_Set_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "auth_method" */
export type Auth_Method_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Auth_Method_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Auth_Method_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "auth_method" */
export type Auth_Method_Update_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

export type Auth_Method_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Auth_Method_Set_Input>;
  /** filter the rows which have to be updated */
  where: Auth_Method_Bool_Exp;
};

/** columns and relationships of "award_receiver_tags" */
export type Award_Receiver_Tags = {
  __typename?: 'award_receiver_tags';
  /** An object relationship */
  award: Awards;
  awardId: Scalars['uuid']['output'];
  /** An object relationship */
  awardReceiver: Users;
  awardReceiverId: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  receiverId: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
  /** An object relationship */
  tag?: Maybe<Tags>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregated selection of "award_receiver_tags" */
export type Award_Receiver_Tags_Aggregate = {
  __typename?: 'award_receiver_tags_aggregate';
  aggregate?: Maybe<Award_Receiver_Tags_Aggregate_Fields>;
  nodes: Array<Award_Receiver_Tags>;
};

export type Award_Receiver_Tags_Aggregate_Bool_Exp = {
  count?: InputMaybe<Award_Receiver_Tags_Aggregate_Bool_Exp_Count>;
};

export type Award_Receiver_Tags_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "award_receiver_tags" */
export type Award_Receiver_Tags_Aggregate_Fields = {
  __typename?: 'award_receiver_tags_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Award_Receiver_Tags_Max_Fields>;
  min?: Maybe<Award_Receiver_Tags_Min_Fields>;
};


/** aggregate fields of "award_receiver_tags" */
export type Award_Receiver_Tags_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "award_receiver_tags" */
export type Award_Receiver_Tags_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Award_Receiver_Tags_Max_Order_By>;
  min?: InputMaybe<Award_Receiver_Tags_Min_Order_By>;
};

/** input type for inserting array relation for remote table "award_receiver_tags" */
export type Award_Receiver_Tags_Arr_Rel_Insert_Input = {
  data: Array<Award_Receiver_Tags_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Award_Receiver_Tags_On_Conflict>;
};

/** Boolean expression to filter rows from the table "award_receiver_tags". All fields are combined with a logical 'AND'. */
export type Award_Receiver_Tags_Bool_Exp = {
  _and?: InputMaybe<Array<Award_Receiver_Tags_Bool_Exp>>;
  _not?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
  _or?: InputMaybe<Array<Award_Receiver_Tags_Bool_Exp>>;
  award?: InputMaybe<Awards_Bool_Exp>;
  awardId?: InputMaybe<Uuid_Comparison_Exp>;
  awardReceiver?: InputMaybe<Users_Bool_Exp>;
  awardReceiverId?: InputMaybe<Uuid_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  receiverId?: InputMaybe<Uuid_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  tag?: InputMaybe<Tags_Bool_Exp>;
  tagId?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "award_receiver_tags" */
export type Award_Receiver_Tags_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'award_receiver_tags_pkey';

/** input type for inserting data into table "award_receiver_tags" */
export type Award_Receiver_Tags_Insert_Input = {
  award?: InputMaybe<Awards_Obj_Rel_Insert_Input>;
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiver?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tag?: InputMaybe<Tags_Obj_Rel_Insert_Input>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Award_Receiver_Tags_Max_Fields = {
  __typename?: 'award_receiver_tags_max_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  awardReceiverId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  receiverId?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "award_receiver_tags" */
export type Award_Receiver_Tags_Max_Order_By = {
  awardId?: InputMaybe<Order_By>;
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  receiverId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Award_Receiver_Tags_Min_Fields = {
  __typename?: 'award_receiver_tags_min_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  awardReceiverId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  receiverId?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "award_receiver_tags" */
export type Award_Receiver_Tags_Min_Order_By = {
  awardId?: InputMaybe<Order_By>;
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  receiverId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "award_receiver_tags" */
export type Award_Receiver_Tags_Mutation_Response = {
  __typename?: 'award_receiver_tags_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Award_Receiver_Tags>;
};

/** on_conflict condition type for table "award_receiver_tags" */
export type Award_Receiver_Tags_On_Conflict = {
  constraint: Award_Receiver_Tags_Constraint;
  update_columns?: Array<Award_Receiver_Tags_Update_Column>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};

/** Ordering options when selecting data from "award_receiver_tags". */
export type Award_Receiver_Tags_Order_By = {
  award?: InputMaybe<Awards_Order_By>;
  awardId?: InputMaybe<Order_By>;
  awardReceiver?: InputMaybe<Users_Order_By>;
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  receiverId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tag?: InputMaybe<Tags_Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** primary key columns input for table: award_receiver_tags */
export type Award_Receiver_Tags_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "award_receiver_tags" */
export type Award_Receiver_Tags_Select_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'awardReceiverId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'receiverId'
  /** column name */
  | 'status'
  /** column name */
  | 'tagId'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "award_receiver_tags" */
export type Award_Receiver_Tags_Set_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "award_receiver_tags" */
export type Award_Receiver_Tags_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Award_Receiver_Tags_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Award_Receiver_Tags_Stream_Cursor_Value_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "award_receiver_tags" */
export type Award_Receiver_Tags_Update_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'awardReceiverId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'receiverId'
  /** column name */
  | 'status'
  /** column name */
  | 'tagId'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Award_Receiver_Tags_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Award_Receiver_Tags_Set_Input>;
  /** filter the rows which have to be updated */
  where: Award_Receiver_Tags_Bool_Exp;
};

/** columns and relationships of "award_receivers" */
export type Award_Receivers = {
  __typename?: 'award_receivers';
  /** An object relationship */
  award: Awards;
  awardId: Scalars['uuid']['output'];
  /** An object relationship */
  claimStatus?: Maybe<Claim_Status>;
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  firstClaim: Scalars['Boolean']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  receiver: Users;
  receiverId: Scalars['uuid']['output'];
  /** An array relationship */
  receiverPosts: Array<Posts>;
  /** An aggregate relationship */
  receiverPosts_aggregate: Posts_Aggregate;
  /** An array relationship */
  requestLogs: Array<Award_Request_Logs>;
  /** An aggregate relationship */
  requestLogs_aggregate: Award_Request_Logs_Aggregate;
  requestReup?: Maybe<Scalars['Boolean']['output']>;
  /** An object relationship */
  requestStatus?: Maybe<Request_Status>;
  requestStatusId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "award_receivers" */
export type Award_ReceiversReceiverPostsArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


/** columns and relationships of "award_receivers" */
export type Award_ReceiversReceiverPosts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


/** columns and relationships of "award_receivers" */
export type Award_ReceiversRequestLogsArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


/** columns and relationships of "award_receivers" */
export type Award_ReceiversRequestLogs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};

/** aggregated selection of "award_receivers" */
export type Award_Receivers_Aggregate = {
  __typename?: 'award_receivers_aggregate';
  aggregate?: Maybe<Award_Receivers_Aggregate_Fields>;
  nodes: Array<Award_Receivers>;
};

export type Award_Receivers_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Award_Receivers_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Award_Receivers_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Award_Receivers_Aggregate_Bool_Exp_Count>;
};

export type Award_Receivers_Aggregate_Bool_Exp_Bool_And = {
  arguments: Award_Receivers_Select_Column_Award_Receivers_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Receivers_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Award_Receivers_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Award_Receivers_Select_Column_Award_Receivers_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Receivers_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Award_Receivers_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Receivers_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "award_receivers" */
export type Award_Receivers_Aggregate_Fields = {
  __typename?: 'award_receivers_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Award_Receivers_Max_Fields>;
  min?: Maybe<Award_Receivers_Min_Fields>;
};


/** aggregate fields of "award_receivers" */
export type Award_Receivers_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "award_receivers" */
export type Award_Receivers_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Award_Receivers_Max_Order_By>;
  min?: InputMaybe<Award_Receivers_Min_Order_By>;
};

/** input type for inserting array relation for remote table "award_receivers" */
export type Award_Receivers_Arr_Rel_Insert_Input = {
  data: Array<Award_Receivers_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Award_Receivers_On_Conflict>;
};

/** Boolean expression to filter rows from the table "award_receivers". All fields are combined with a logical 'AND'. */
export type Award_Receivers_Bool_Exp = {
  _and?: InputMaybe<Array<Award_Receivers_Bool_Exp>>;
  _not?: InputMaybe<Award_Receivers_Bool_Exp>;
  _or?: InputMaybe<Array<Award_Receivers_Bool_Exp>>;
  award?: InputMaybe<Awards_Bool_Exp>;
  awardId?: InputMaybe<Uuid_Comparison_Exp>;
  claimStatus?: InputMaybe<Claim_Status_Bool_Exp>;
  claimStatusId?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  firstClaim?: InputMaybe<Boolean_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  receiver?: InputMaybe<Users_Bool_Exp>;
  receiverId?: InputMaybe<Uuid_Comparison_Exp>;
  receiverPosts?: InputMaybe<Posts_Bool_Exp>;
  receiverPosts_aggregate?: InputMaybe<Posts_Aggregate_Bool_Exp>;
  requestLogs?: InputMaybe<Award_Request_Logs_Bool_Exp>;
  requestLogs_aggregate?: InputMaybe<Award_Request_Logs_Aggregate_Bool_Exp>;
  requestReup?: InputMaybe<Boolean_Comparison_Exp>;
  requestStatus?: InputMaybe<Request_Status_Bool_Exp>;
  requestStatusId?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "award_receivers" */
export type Award_Receivers_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'award_receivers_pkey';

/** input type for inserting data into table "award_receivers" */
export type Award_Receivers_Insert_Input = {
  award?: InputMaybe<Awards_Obj_Rel_Insert_Input>;
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  claimStatus?: InputMaybe<Claim_Status_Obj_Rel_Insert_Input>;
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstClaim?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  receiver?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  receiverPosts?: InputMaybe<Posts_Arr_Rel_Insert_Input>;
  requestLogs?: InputMaybe<Award_Request_Logs_Arr_Rel_Insert_Input>;
  requestReup?: InputMaybe<Scalars['Boolean']['input']>;
  requestStatus?: InputMaybe<Request_Status_Obj_Rel_Insert_Input>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Award_Receivers_Max_Fields = {
  __typename?: 'award_receivers_max_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  receiverId?: Maybe<Scalars['uuid']['output']>;
  requestStatusId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "award_receivers" */
export type Award_Receivers_Max_Order_By = {
  awardId?: InputMaybe<Order_By>;
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  receiverId?: InputMaybe<Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Award_Receivers_Min_Fields = {
  __typename?: 'award_receivers_min_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  receiverId?: Maybe<Scalars['uuid']['output']>;
  requestStatusId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "award_receivers" */
export type Award_Receivers_Min_Order_By = {
  awardId?: InputMaybe<Order_By>;
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  receiverId?: InputMaybe<Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "award_receivers" */
export type Award_Receivers_Mutation_Response = {
  __typename?: 'award_receivers_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Award_Receivers>;
};

/** input type for inserting object relation for remote table "award_receivers" */
export type Award_Receivers_Obj_Rel_Insert_Input = {
  data: Award_Receivers_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Award_Receivers_On_Conflict>;
};

/** on_conflict condition type for table "award_receivers" */
export type Award_Receivers_On_Conflict = {
  constraint: Award_Receivers_Constraint;
  update_columns?: Array<Award_Receivers_Update_Column>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};

/** Ordering options when selecting data from "award_receivers". */
export type Award_Receivers_Order_By = {
  award?: InputMaybe<Awards_Order_By>;
  awardId?: InputMaybe<Order_By>;
  claimStatus?: InputMaybe<Claim_Status_Order_By>;
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  firstClaim?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  receiver?: InputMaybe<Users_Order_By>;
  receiverId?: InputMaybe<Order_By>;
  receiverPosts_aggregate?: InputMaybe<Posts_Aggregate_Order_By>;
  requestLogs_aggregate?: InputMaybe<Award_Request_Logs_Aggregate_Order_By>;
  requestReup?: InputMaybe<Order_By>;
  requestStatus?: InputMaybe<Request_Status_Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** primary key columns input for table: award_receivers */
export type Award_Receivers_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "award_receivers" */
export type Award_Receivers_Select_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'claimStatusId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'firstClaim'
  /** column name */
  | 'id'
  /** column name */
  | 'receiverId'
  /** column name */
  | 'requestReup'
  /** column name */
  | 'requestStatusId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** select "award_receivers_aggregate_bool_exp_bool_and_arguments_columns" columns of table "award_receivers" */
export type Award_Receivers_Select_Column_Award_Receivers_Aggregate_Bool_Exp_Bool_And_Arguments_Columns =
  /** column name */
  | 'firstClaim'
  /** column name */
  | 'requestReup';

/** select "award_receivers_aggregate_bool_exp_bool_or_arguments_columns" columns of table "award_receivers" */
export type Award_Receivers_Select_Column_Award_Receivers_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns =
  /** column name */
  | 'firstClaim'
  /** column name */
  | 'requestReup';

/** input type for updating data in table "award_receivers" */
export type Award_Receivers_Set_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstClaim?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  requestReup?: InputMaybe<Scalars['Boolean']['input']>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "award_receivers" */
export type Award_Receivers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Award_Receivers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Award_Receivers_Stream_Cursor_Value_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstClaim?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  receiverId?: InputMaybe<Scalars['uuid']['input']>;
  requestReup?: InputMaybe<Scalars['Boolean']['input']>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "award_receivers" */
export type Award_Receivers_Update_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'claimStatusId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'firstClaim'
  /** column name */
  | 'id'
  /** column name */
  | 'receiverId'
  /** column name */
  | 'requestReup'
  /** column name */
  | 'requestStatusId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Award_Receivers_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Award_Receivers_Set_Input>;
  /** filter the rows which have to be updated */
  where: Award_Receivers_Bool_Exp;
};

/** columns and relationships of "award_request_logs" */
export type Award_Request_Logs = {
  __typename?: 'award_request_logs';
  /** An object relationship */
  awardReceiver: Award_Receivers;
  awardReceiverId: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  createdBy: Scalars['uuid']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  lastName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  /** An array relationship */
  photos: Array<Reference_Files>;
  /** An aggregate relationship */
  photos_aggregate: Reference_Files_Aggregate;
  reason?: Maybe<Scalars['String']['output']>;
  requestStatusId: Scalars['String']['output'];
  status: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "award_request_logs" */
export type Award_Request_LogsPhotosArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


/** columns and relationships of "award_request_logs" */
export type Award_Request_LogsPhotos_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};

/** aggregated selection of "award_request_logs" */
export type Award_Request_Logs_Aggregate = {
  __typename?: 'award_request_logs_aggregate';
  aggregate?: Maybe<Award_Request_Logs_Aggregate_Fields>;
  nodes: Array<Award_Request_Logs>;
};

export type Award_Request_Logs_Aggregate_Bool_Exp = {
  count?: InputMaybe<Award_Request_Logs_Aggregate_Bool_Exp_Count>;
};

export type Award_Request_Logs_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Request_Logs_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "award_request_logs" */
export type Award_Request_Logs_Aggregate_Fields = {
  __typename?: 'award_request_logs_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Award_Request_Logs_Max_Fields>;
  min?: Maybe<Award_Request_Logs_Min_Fields>;
};


/** aggregate fields of "award_request_logs" */
export type Award_Request_Logs_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "award_request_logs" */
export type Award_Request_Logs_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Award_Request_Logs_Max_Order_By>;
  min?: InputMaybe<Award_Request_Logs_Min_Order_By>;
};

/** input type for inserting array relation for remote table "award_request_logs" */
export type Award_Request_Logs_Arr_Rel_Insert_Input = {
  data: Array<Award_Request_Logs_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Award_Request_Logs_On_Conflict>;
};

/** Boolean expression to filter rows from the table "award_request_logs". All fields are combined with a logical 'AND'. */
export type Award_Request_Logs_Bool_Exp = {
  _and?: InputMaybe<Array<Award_Request_Logs_Bool_Exp>>;
  _not?: InputMaybe<Award_Request_Logs_Bool_Exp>;
  _or?: InputMaybe<Array<Award_Request_Logs_Bool_Exp>>;
  awardReceiver?: InputMaybe<Award_Receivers_Bool_Exp>;
  awardReceiverId?: InputMaybe<Uuid_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  firstName?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  lastName?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  photos?: InputMaybe<Reference_Files_Bool_Exp>;
  photos_aggregate?: InputMaybe<Reference_Files_Aggregate_Bool_Exp>;
  reason?: InputMaybe<String_Comparison_Exp>;
  requestStatusId?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "award_request_logs" */
export type Award_Request_Logs_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'award_requests_pkey';

/** input type for inserting data into table "award_request_logs" */
export type Award_Request_Logs_Insert_Input = {
  awardReceiver?: InputMaybe<Award_Receivers_Obj_Rel_Insert_Input>;
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  photos?: InputMaybe<Reference_Files_Arr_Rel_Insert_Input>;
  reason?: InputMaybe<Scalars['String']['input']>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Award_Request_Logs_Max_Fields = {
  __typename?: 'award_request_logs_max_fields';
  awardReceiverId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  reason?: Maybe<Scalars['String']['output']>;
  requestStatusId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "award_request_logs" */
export type Award_Request_Logs_Max_Order_By = {
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  firstName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastName?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  reason?: InputMaybe<Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Award_Request_Logs_Min_Fields = {
  __typename?: 'award_request_logs_min_fields';
  awardReceiverId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  reason?: Maybe<Scalars['String']['output']>;
  requestStatusId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "award_request_logs" */
export type Award_Request_Logs_Min_Order_By = {
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  firstName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastName?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  reason?: InputMaybe<Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "award_request_logs" */
export type Award_Request_Logs_Mutation_Response = {
  __typename?: 'award_request_logs_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Award_Request_Logs>;
};

/** on_conflict condition type for table "award_request_logs" */
export type Award_Request_Logs_On_Conflict = {
  constraint: Award_Request_Logs_Constraint;
  update_columns?: Array<Award_Request_Logs_Update_Column>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};

/** Ordering options when selecting data from "award_request_logs". */
export type Award_Request_Logs_Order_By = {
  awardReceiver?: InputMaybe<Award_Receivers_Order_By>;
  awardReceiverId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  firstName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastName?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  photos_aggregate?: InputMaybe<Reference_Files_Aggregate_Order_By>;
  reason?: InputMaybe<Order_By>;
  requestStatusId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** primary key columns input for table: award_request_logs */
export type Award_Request_Logs_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "award_request_logs" */
export type Award_Request_Logs_Select_Column =
  /** column name */
  | 'awardReceiverId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'firstName'
  /** column name */
  | 'id'
  /** column name */
  | 'lastName'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'reason'
  /** column name */
  | 'requestStatusId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "award_request_logs" */
export type Award_Request_Logs_Set_Input = {
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  reason?: InputMaybe<Scalars['String']['input']>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "award_request_logs" */
export type Award_Request_Logs_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Award_Request_Logs_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Award_Request_Logs_Stream_Cursor_Value_Input = {
  awardReceiverId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  reason?: InputMaybe<Scalars['String']['input']>;
  requestStatusId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "award_request_logs" */
export type Award_Request_Logs_Update_Column =
  /** column name */
  | 'awardReceiverId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'firstName'
  /** column name */
  | 'id'
  /** column name */
  | 'lastName'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'reason'
  /** column name */
  | 'requestStatusId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Award_Request_Logs_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Award_Request_Logs_Set_Input>;
  /** filter the rows which have to be updated */
  where: Award_Request_Logs_Bool_Exp;
};

/** columns and relationships of "award_tags" */
export type Award_Tags = {
  __typename?: 'award_tags';
  /** An object relationship */
  award: Awards;
  awardId: Scalars['uuid']['output'];
  awardReceiverTagId?: Maybe<Scalars['uuid']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  status: Scalars['String']['output'];
  /** An object relationship */
  tag?: Maybe<Tags>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregated selection of "award_tags" */
export type Award_Tags_Aggregate = {
  __typename?: 'award_tags_aggregate';
  aggregate?: Maybe<Award_Tags_Aggregate_Fields>;
  nodes: Array<Award_Tags>;
};

export type Award_Tags_Aggregate_Bool_Exp = {
  count?: InputMaybe<Award_Tags_Aggregate_Bool_Exp_Count>;
};

export type Award_Tags_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Award_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Award_Tags_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "award_tags" */
export type Award_Tags_Aggregate_Fields = {
  __typename?: 'award_tags_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Award_Tags_Max_Fields>;
  min?: Maybe<Award_Tags_Min_Fields>;
};


/** aggregate fields of "award_tags" */
export type Award_Tags_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Award_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "award_tags" */
export type Award_Tags_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Award_Tags_Max_Order_By>;
  min?: InputMaybe<Award_Tags_Min_Order_By>;
};

/** input type for inserting array relation for remote table "award_tags" */
export type Award_Tags_Arr_Rel_Insert_Input = {
  data: Array<Award_Tags_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Award_Tags_On_Conflict>;
};

/** Boolean expression to filter rows from the table "award_tags". All fields are combined with a logical 'AND'. */
export type Award_Tags_Bool_Exp = {
  _and?: InputMaybe<Array<Award_Tags_Bool_Exp>>;
  _not?: InputMaybe<Award_Tags_Bool_Exp>;
  _or?: InputMaybe<Array<Award_Tags_Bool_Exp>>;
  award?: InputMaybe<Awards_Bool_Exp>;
  awardId?: InputMaybe<Uuid_Comparison_Exp>;
  awardReceiverTagId?: InputMaybe<Uuid_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  tag?: InputMaybe<Tags_Bool_Exp>;
  tagId?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "award_tags" */
export type Award_Tags_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'award_tags_pkey';

/** input type for inserting data into table "award_tags" */
export type Award_Tags_Insert_Input = {
  award?: InputMaybe<Awards_Obj_Rel_Insert_Input>;
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiverTagId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tag?: InputMaybe<Tags_Obj_Rel_Insert_Input>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Award_Tags_Max_Fields = {
  __typename?: 'award_tags_max_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  awardReceiverTagId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "award_tags" */
export type Award_Tags_Max_Order_By = {
  awardId?: InputMaybe<Order_By>;
  awardReceiverTagId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Award_Tags_Min_Fields = {
  __typename?: 'award_tags_min_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  awardReceiverTagId?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  tagId?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "award_tags" */
export type Award_Tags_Min_Order_By = {
  awardId?: InputMaybe<Order_By>;
  awardReceiverTagId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "award_tags" */
export type Award_Tags_Mutation_Response = {
  __typename?: 'award_tags_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Award_Tags>;
};

/** on_conflict condition type for table "award_tags" */
export type Award_Tags_On_Conflict = {
  constraint: Award_Tags_Constraint;
  update_columns?: Array<Award_Tags_Update_Column>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};

/** Ordering options when selecting data from "award_tags". */
export type Award_Tags_Order_By = {
  award?: InputMaybe<Awards_Order_By>;
  awardId?: InputMaybe<Order_By>;
  awardReceiverTagId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  tag?: InputMaybe<Tags_Order_By>;
  tagId?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** primary key columns input for table: award_tags */
export type Award_Tags_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "award_tags" */
export type Award_Tags_Select_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'awardReceiverTagId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'tagId'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "award_tags" */
export type Award_Tags_Set_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiverTagId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "award_tags" */
export type Award_Tags_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Award_Tags_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Award_Tags_Stream_Cursor_Value_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  awardReceiverTagId?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  tagId?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "award_tags" */
export type Award_Tags_Update_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'awardReceiverTagId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'tagId'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Award_Tags_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Award_Tags_Set_Input>;
  /** filter the rows which have to be updated */
  where: Award_Tags_Bool_Exp;
};

/** columns and relationships of "awards" */
export type Awards = {
  __typename?: 'awards';
  /** An array relationship */
  awardReceiverTags: Array<Award_Receiver_Tags>;
  /** An aggregate relationship */
  awardReceiverTags_aggregate: Award_Receiver_Tags_Aggregate;
  /** An array relationship */
  awardTags: Array<Award_Tags>;
  /** An aggregate relationship */
  awardTags_aggregate: Award_Tags_Aggregate;
  /** An object relationship */
  claimStatus?: Maybe<Claim_Status>;
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdUser?: Maybe<System_Users>;
  fileName?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  imageHeight?: Maybe<Scalars['numeric']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  imageWidth?: Maybe<Scalars['numeric']['output']>;
  name: Scalars['String']['output'];
  number: Scalars['Int']['output'];
  /** An object relationship */
  order: Orders;
  orderId: Scalars['uuid']['output'];
  /** An array relationship */
  posts: Array<Posts>;
  /** An aggregate relationship */
  posts_aggregate: Posts_Aggregate;
  qrCodeUrl?: Maybe<Scalars['String']['output']>;
  receiverName?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  receivers: Array<Award_Receivers>;
  /** An aggregate relationship */
  receivers_aggregate: Award_Receivers_Aggregate;
  searchKeywords?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  updatedUser?: Maybe<System_Users>;
};


/** columns and relationships of "awards" */
export type AwardsAwardReceiverTagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsAwardReceiverTags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsAwardTagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsAwardTags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsPostsArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsPosts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsReceiversArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


/** columns and relationships of "awards" */
export type AwardsReceivers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};

/** aggregated selection of "awards" */
export type Awards_Aggregate = {
  __typename?: 'awards_aggregate';
  aggregate?: Maybe<Awards_Aggregate_Fields>;
  nodes: Array<Awards>;
};

export type Awards_Aggregate_Bool_Exp = {
  count?: InputMaybe<Awards_Aggregate_Bool_Exp_Count>;
};

export type Awards_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Awards_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Awards_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "awards" */
export type Awards_Aggregate_Fields = {
  __typename?: 'awards_aggregate_fields';
  avg?: Maybe<Awards_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Awards_Max_Fields>;
  min?: Maybe<Awards_Min_Fields>;
  stddev?: Maybe<Awards_Stddev_Fields>;
  stddev_pop?: Maybe<Awards_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Awards_Stddev_Samp_Fields>;
  sum?: Maybe<Awards_Sum_Fields>;
  var_pop?: Maybe<Awards_Var_Pop_Fields>;
  var_samp?: Maybe<Awards_Var_Samp_Fields>;
  variance?: Maybe<Awards_Variance_Fields>;
};


/** aggregate fields of "awards" */
export type Awards_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Awards_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "awards" */
export type Awards_Aggregate_Order_By = {
  avg?: InputMaybe<Awards_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Awards_Max_Order_By>;
  min?: InputMaybe<Awards_Min_Order_By>;
  stddev?: InputMaybe<Awards_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Awards_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Awards_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Awards_Sum_Order_By>;
  var_pop?: InputMaybe<Awards_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Awards_Var_Samp_Order_By>;
  variance?: InputMaybe<Awards_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "awards" */
export type Awards_Arr_Rel_Insert_Input = {
  data: Array<Awards_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Awards_On_Conflict>;
};

/** aggregate avg on columns */
export type Awards_Avg_Fields = {
  __typename?: 'awards_avg_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "awards" */
export type Awards_Avg_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "awards". All fields are combined with a logical 'AND'. */
export type Awards_Bool_Exp = {
  _and?: InputMaybe<Array<Awards_Bool_Exp>>;
  _not?: InputMaybe<Awards_Bool_Exp>;
  _or?: InputMaybe<Array<Awards_Bool_Exp>>;
  awardReceiverTags?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
  awardReceiverTags_aggregate?: InputMaybe<Award_Receiver_Tags_Aggregate_Bool_Exp>;
  awardTags?: InputMaybe<Award_Tags_Bool_Exp>;
  awardTags_aggregate?: InputMaybe<Award_Tags_Aggregate_Bool_Exp>;
  claimStatus?: InputMaybe<Claim_Status_Bool_Exp>;
  claimStatusId?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdUser?: InputMaybe<System_Users_Bool_Exp>;
  fileName?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  imageHeight?: InputMaybe<Numeric_Comparison_Exp>;
  imageUrl?: InputMaybe<String_Comparison_Exp>;
  imageWidth?: InputMaybe<Numeric_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  number?: InputMaybe<Int_Comparison_Exp>;
  order?: InputMaybe<Orders_Bool_Exp>;
  orderId?: InputMaybe<Uuid_Comparison_Exp>;
  posts?: InputMaybe<Posts_Bool_Exp>;
  posts_aggregate?: InputMaybe<Posts_Aggregate_Bool_Exp>;
  qrCodeUrl?: InputMaybe<String_Comparison_Exp>;
  receiverName?: InputMaybe<String_Comparison_Exp>;
  receivers?: InputMaybe<Award_Receivers_Bool_Exp>;
  receivers_aggregate?: InputMaybe<Award_Receivers_Aggregate_Bool_Exp>;
  searchKeywords?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  updatedUser?: InputMaybe<System_Users_Bool_Exp>;
};

/** unique or primary key constraints on table "awards" */
export type Awards_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'awards_pkey';

/** input type for incrementing numeric columns in table "awards" */
export type Awards_Inc_Input = {
  imageHeight?: InputMaybe<Scalars['numeric']['input']>;
  imageWidth?: InputMaybe<Scalars['numeric']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "awards" */
export type Awards_Insert_Input = {
  awardReceiverTags?: InputMaybe<Award_Receiver_Tags_Arr_Rel_Insert_Input>;
  awardTags?: InputMaybe<Award_Tags_Arr_Rel_Insert_Input>;
  claimStatus?: InputMaybe<Claim_Status_Obj_Rel_Insert_Input>;
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  fileName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  imageHeight?: InputMaybe<Scalars['numeric']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  imageWidth?: InputMaybe<Scalars['numeric']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Orders_Obj_Rel_Insert_Input>;
  orderId?: InputMaybe<Scalars['uuid']['input']>;
  posts?: InputMaybe<Posts_Arr_Rel_Insert_Input>;
  qrCodeUrl?: InputMaybe<Scalars['String']['input']>;
  receiverName?: InputMaybe<Scalars['String']['input']>;
  receivers?: InputMaybe<Award_Receivers_Arr_Rel_Insert_Input>;
  searchKeywords?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  updatedUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Awards_Max_Fields = {
  __typename?: 'awards_max_fields';
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  fileName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  imageHeight?: Maybe<Scalars['numeric']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  imageWidth?: Maybe<Scalars['numeric']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['Int']['output']>;
  orderId?: Maybe<Scalars['uuid']['output']>;
  qrCodeUrl?: Maybe<Scalars['String']['output']>;
  receiverName?: Maybe<Scalars['String']['output']>;
  searchKeywords?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "awards" */
export type Awards_Max_Order_By = {
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  fileName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  imageHeight?: InputMaybe<Order_By>;
  imageUrl?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  orderId?: InputMaybe<Order_By>;
  qrCodeUrl?: InputMaybe<Order_By>;
  receiverName?: InputMaybe<Order_By>;
  searchKeywords?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Awards_Min_Fields = {
  __typename?: 'awards_min_fields';
  claimStatusId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  fileName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  imageHeight?: Maybe<Scalars['numeric']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  imageWidth?: Maybe<Scalars['numeric']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['Int']['output']>;
  orderId?: Maybe<Scalars['uuid']['output']>;
  qrCodeUrl?: Maybe<Scalars['String']['output']>;
  receiverName?: Maybe<Scalars['String']['output']>;
  searchKeywords?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "awards" */
export type Awards_Min_Order_By = {
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  fileName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  imageHeight?: InputMaybe<Order_By>;
  imageUrl?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  orderId?: InputMaybe<Order_By>;
  qrCodeUrl?: InputMaybe<Order_By>;
  receiverName?: InputMaybe<Order_By>;
  searchKeywords?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "awards" */
export type Awards_Mutation_Response = {
  __typename?: 'awards_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Awards>;
};

/** input type for inserting object relation for remote table "awards" */
export type Awards_Obj_Rel_Insert_Input = {
  data: Awards_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Awards_On_Conflict>;
};

/** on_conflict condition type for table "awards" */
export type Awards_On_Conflict = {
  constraint: Awards_Constraint;
  update_columns?: Array<Awards_Update_Column>;
  where?: InputMaybe<Awards_Bool_Exp>;
};

/** Ordering options when selecting data from "awards". */
export type Awards_Order_By = {
  awardReceiverTags_aggregate?: InputMaybe<Award_Receiver_Tags_Aggregate_Order_By>;
  awardTags_aggregate?: InputMaybe<Award_Tags_Aggregate_Order_By>;
  claimStatus?: InputMaybe<Claim_Status_Order_By>;
  claimStatusId?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdUser?: InputMaybe<System_Users_Order_By>;
  fileName?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  imageHeight?: InputMaybe<Order_By>;
  imageUrl?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  order?: InputMaybe<Orders_Order_By>;
  orderId?: InputMaybe<Order_By>;
  posts_aggregate?: InputMaybe<Posts_Aggregate_Order_By>;
  qrCodeUrl?: InputMaybe<Order_By>;
  receiverName?: InputMaybe<Order_By>;
  receivers_aggregate?: InputMaybe<Award_Receivers_Aggregate_Order_By>;
  searchKeywords?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  updatedUser?: InputMaybe<System_Users_Order_By>;
};

/** primary key columns input for table: awards */
export type Awards_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "awards" */
export type Awards_Select_Column =
  /** column name */
  | 'claimStatusId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'fileName'
  /** column name */
  | 'id'
  /** column name */
  | 'imageHeight'
  /** column name */
  | 'imageUrl'
  /** column name */
  | 'imageWidth'
  /** column name */
  | 'name'
  /** column name */
  | 'number'
  /** column name */
  | 'orderId'
  /** column name */
  | 'qrCodeUrl'
  /** column name */
  | 'receiverName'
  /** column name */
  | 'searchKeywords'
  /** column name */
  | 'slug'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "awards" */
export type Awards_Set_Input = {
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  fileName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  imageHeight?: InputMaybe<Scalars['numeric']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  imageWidth?: InputMaybe<Scalars['numeric']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  orderId?: InputMaybe<Scalars['uuid']['input']>;
  qrCodeUrl?: InputMaybe<Scalars['String']['input']>;
  receiverName?: InputMaybe<Scalars['String']['input']>;
  searchKeywords?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate stddev on columns */
export type Awards_Stddev_Fields = {
  __typename?: 'awards_stddev_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "awards" */
export type Awards_Stddev_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Awards_Stddev_Pop_Fields = {
  __typename?: 'awards_stddev_pop_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "awards" */
export type Awards_Stddev_Pop_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Awards_Stddev_Samp_Fields = {
  __typename?: 'awards_stddev_samp_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "awards" */
export type Awards_Stddev_Samp_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "awards" */
export type Awards_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Awards_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Awards_Stream_Cursor_Value_Input = {
  claimStatusId?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  fileName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  imageHeight?: InputMaybe<Scalars['numeric']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  imageWidth?: InputMaybe<Scalars['numeric']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  orderId?: InputMaybe<Scalars['uuid']['input']>;
  qrCodeUrl?: InputMaybe<Scalars['String']['input']>;
  receiverName?: InputMaybe<Scalars['String']['input']>;
  searchKeywords?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type Awards_Sum_Fields = {
  __typename?: 'awards_sum_fields';
  imageHeight?: Maybe<Scalars['numeric']['output']>;
  imageWidth?: Maybe<Scalars['numeric']['output']>;
  number?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "awards" */
export type Awards_Sum_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** update columns of table "awards" */
export type Awards_Update_Column =
  /** column name */
  | 'claimStatusId'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'fileName'
  /** column name */
  | 'id'
  /** column name */
  | 'imageHeight'
  /** column name */
  | 'imageUrl'
  /** column name */
  | 'imageWidth'
  /** column name */
  | 'name'
  /** column name */
  | 'number'
  /** column name */
  | 'orderId'
  /** column name */
  | 'qrCodeUrl'
  /** column name */
  | 'receiverName'
  /** column name */
  | 'searchKeywords'
  /** column name */
  | 'slug'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Awards_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Awards_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Awards_Set_Input>;
  /** filter the rows which have to be updated */
  where: Awards_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Awards_Var_Pop_Fields = {
  __typename?: 'awards_var_pop_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "awards" */
export type Awards_Var_Pop_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Awards_Var_Samp_Fields = {
  __typename?: 'awards_var_samp_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "awards" */
export type Awards_Var_Samp_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Awards_Variance_Fields = {
  __typename?: 'awards_variance_fields';
  imageHeight?: Maybe<Scalars['Float']['output']>;
  imageWidth?: Maybe<Scalars['Float']['output']>;
  number?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "awards" */
export type Awards_Variance_Order_By = {
  imageHeight?: InputMaybe<Order_By>;
  imageWidth?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
};

/** columns and relationships of "claim_status" */
export type Claim_Status = {
  __typename?: 'claim_status';
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['jsonb']['output']>;
};


/** columns and relationships of "claim_status" */
export type Claim_StatusNameArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "claim_status" */
export type Claim_Status_Aggregate = {
  __typename?: 'claim_status_aggregate';
  aggregate?: Maybe<Claim_Status_Aggregate_Fields>;
  nodes: Array<Claim_Status>;
};

/** aggregate fields of "claim_status" */
export type Claim_Status_Aggregate_Fields = {
  __typename?: 'claim_status_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Claim_Status_Max_Fields>;
  min?: Maybe<Claim_Status_Min_Fields>;
};


/** aggregate fields of "claim_status" */
export type Claim_Status_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Claim_Status_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Claim_Status_Append_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "claim_status". All fields are combined with a logical 'AND'. */
export type Claim_Status_Bool_Exp = {
  _and?: InputMaybe<Array<Claim_Status_Bool_Exp>>;
  _not?: InputMaybe<Claim_Status_Bool_Exp>;
  _or?: InputMaybe<Array<Claim_Status_Bool_Exp>>;
  id?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "claim_status" */
export type Claim_Status_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'claim_status_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Claim_Status_Delete_At_Path_Input = {
  name?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Claim_Status_Delete_Elem_Input = {
  name?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Claim_Status_Delete_Key_Input = {
  name?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "claim_status" */
export type Claim_Status_Insert_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Claim_Status_Max_Fields = {
  __typename?: 'claim_status_max_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Claim_Status_Min_Fields = {
  __typename?: 'claim_status_min_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "claim_status" */
export type Claim_Status_Mutation_Response = {
  __typename?: 'claim_status_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Claim_Status>;
};

/** input type for inserting object relation for remote table "claim_status" */
export type Claim_Status_Obj_Rel_Insert_Input = {
  data: Claim_Status_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Claim_Status_On_Conflict>;
};

/** on_conflict condition type for table "claim_status" */
export type Claim_Status_On_Conflict = {
  constraint: Claim_Status_Constraint;
  update_columns?: Array<Claim_Status_Update_Column>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};

/** Ordering options when selecting data from "claim_status". */
export type Claim_Status_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** primary key columns input for table: claim_status */
export type Claim_Status_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Claim_Status_Prepend_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "claim_status" */
export type Claim_Status_Select_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

/** input type for updating data in table "claim_status" */
export type Claim_Status_Set_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Streaming cursor of the table "claim_status" */
export type Claim_Status_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Claim_Status_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Claim_Status_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** update columns of table "claim_status" */
export type Claim_Status_Update_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

export type Claim_Status_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Claim_Status_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Claim_Status_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Claim_Status_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Claim_Status_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Claim_Status_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Claim_Status_Set_Input>;
  /** filter the rows which have to be updated */
  where: Claim_Status_Bool_Exp;
};

/** columns and relationships of "configurations" */
export type Configurations = {
  __typename?: 'configurations';
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  key: Scalars['String']['output'];
  name: Scalars['String']['output'];
  status: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "configurations" */
export type Configurations_Aggregate = {
  __typename?: 'configurations_aggregate';
  aggregate?: Maybe<Configurations_Aggregate_Fields>;
  nodes: Array<Configurations>;
};

/** aggregate fields of "configurations" */
export type Configurations_Aggregate_Fields = {
  __typename?: 'configurations_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Configurations_Max_Fields>;
  min?: Maybe<Configurations_Min_Fields>;
};


/** aggregate fields of "configurations" */
export type Configurations_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Configurations_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "configurations". All fields are combined with a logical 'AND'. */
export type Configurations_Bool_Exp = {
  _and?: InputMaybe<Array<Configurations_Bool_Exp>>;
  _not?: InputMaybe<Configurations_Bool_Exp>;
  _or?: InputMaybe<Array<Configurations_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  key?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  value?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "configurations" */
export type Configurations_Constraint =
  /** unique or primary key constraint on columns "key" */
  | 'configurations_pkey';

/** input type for inserting data into table "configurations" */
export type Configurations_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Configurations_Max_Fields = {
  __typename?: 'configurations_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Configurations_Min_Fields = {
  __typename?: 'configurations_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "configurations" */
export type Configurations_Mutation_Response = {
  __typename?: 'configurations_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Configurations>;
};

/** on_conflict condition type for table "configurations" */
export type Configurations_On_Conflict = {
  constraint: Configurations_Constraint;
  update_columns?: Array<Configurations_Update_Column>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};

/** Ordering options when selecting data from "configurations". */
export type Configurations_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  key?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  value?: InputMaybe<Order_By>;
};

/** primary key columns input for table: configurations */
export type Configurations_Pk_Columns_Input = {
  key: Scalars['String']['input'];
};

/** select columns of table "configurations" */
export type Configurations_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'key'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'value';

/** input type for updating data in table "configurations" */
export type Configurations_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "configurations" */
export type Configurations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Configurations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Configurations_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "configurations" */
export type Configurations_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'key'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'value';

export type Configurations_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Configurations_Set_Input>;
  /** filter the rows which have to be updated */
  where: Configurations_Bool_Exp;
};

/** ordering argument of a cursor */
export type Cursor_Ordering =
  /** ascending ordering of the cursor */
  | 'ASC'
  /** descending ordering of the cursor */
  | 'DESC';

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export type Date_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['date']['input']>;
  _gt?: InputMaybe<Scalars['date']['input']>;
  _gte?: InputMaybe<Scalars['date']['input']>;
  _in?: InputMaybe<Array<Scalars['date']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['date']['input']>;
  _lte?: InputMaybe<Scalars['date']['input']>;
  _neq?: InputMaybe<Scalars['date']['input']>;
  _nin?: InputMaybe<Array<Scalars['date']['input']>>;
};

/** Boolean expression to compare columns of type "inet". All fields are combined with logical 'AND'. */
export type Inet_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['inet']['input']>;
  _gt?: InputMaybe<Scalars['inet']['input']>;
  _gte?: InputMaybe<Scalars['inet']['input']>;
  _in?: InputMaybe<Array<Scalars['inet']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['inet']['input']>;
  _lte?: InputMaybe<Scalars['inet']['input']>;
  _neq?: InputMaybe<Scalars['inet']['input']>;
  _nin?: InputMaybe<Array<Scalars['inet']['input']>>;
};

/** Boolean expression to compare columns of type "json". All fields are combined with logical 'AND'. */
export type Json_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['json']['input']>;
  _gt?: InputMaybe<Scalars['json']['input']>;
  _gte?: InputMaybe<Scalars['json']['input']>;
  _in?: InputMaybe<Array<Scalars['json']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['json']['input']>;
  _lte?: InputMaybe<Scalars['json']['input']>;
  _neq?: InputMaybe<Scalars['json']['input']>;
  _nin?: InputMaybe<Array<Scalars['json']['input']>>;
};

export type Jsonb_Cast_Exp = {
  String?: InputMaybe<String_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Comparison_Exp = {
  _cast?: InputMaybe<Jsonb_Cast_Exp>;
  /** is the column contained in the given json value */
  _contained_in?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the column contain the given json value at the top level */
  _contains?: InputMaybe<Scalars['jsonb']['input']>;
  _eq?: InputMaybe<Scalars['jsonb']['input']>;
  _gt?: InputMaybe<Scalars['jsonb']['input']>;
  _gte?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: InputMaybe<Scalars['String']['input']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: InputMaybe<Array<Scalars['String']['input']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['jsonb']['input']>;
  _lte?: InputMaybe<Scalars['jsonb']['input']>;
  _neq?: InputMaybe<Scalars['jsonb']['input']>;
  _nin?: InputMaybe<Array<Scalars['jsonb']['input']>>;
};

/** mutation root */
export type Mutation_Root = {
  __typename?: 'mutation_root';
  actionBlockUser: MessageResponse;
  actionChangeSystemUserPassword: MessageResponse;
  actionCreateSystemUser: MessageResponse;
  actionDeleteSystemUser: MessageResponse;
  actionDeleteUser: MessageResponse;
  actionUpdateSystemUser: MessageResponse;
  actionUpdateUser: MessageResponse;
  adminUpsertAwardTag: MessageResponse;
  approveClaimRequest: MessageResponse;
  claimAward: MessageResponse;
  createOrder: CreateOrderOutput;
  createPost: MessageResponse;
  deleteAward: MessageResponse;
  deleteMe: MessageResponse;
  deleteOrder: MessageResponse;
  deletePost: MessageResponse;
  /** delete data from the table: "auth_method" */
  delete_auth_method?: Maybe<Auth_Method_Mutation_Response>;
  /** delete single row from the table: "auth_method" */
  delete_auth_method_by_pk?: Maybe<Auth_Method>;
  /** delete data from the table: "award_receiver_tags" */
  delete_award_receiver_tags?: Maybe<Award_Receiver_Tags_Mutation_Response>;
  /** delete single row from the table: "award_receiver_tags" */
  delete_award_receiver_tags_by_pk?: Maybe<Award_Receiver_Tags>;
  /** delete data from the table: "award_receivers" */
  delete_award_receivers?: Maybe<Award_Receivers_Mutation_Response>;
  /** delete single row from the table: "award_receivers" */
  delete_award_receivers_by_pk?: Maybe<Award_Receivers>;
  /** delete data from the table: "award_request_logs" */
  delete_award_request_logs?: Maybe<Award_Request_Logs_Mutation_Response>;
  /** delete single row from the table: "award_request_logs" */
  delete_award_request_logs_by_pk?: Maybe<Award_Request_Logs>;
  /** delete data from the table: "award_tags" */
  delete_award_tags?: Maybe<Award_Tags_Mutation_Response>;
  /** delete single row from the table: "award_tags" */
  delete_award_tags_by_pk?: Maybe<Award_Tags>;
  /** delete data from the table: "awards" */
  delete_awards?: Maybe<Awards_Mutation_Response>;
  /** delete single row from the table: "awards" */
  delete_awards_by_pk?: Maybe<Awards>;
  /** delete data from the table: "claim_status" */
  delete_claim_status?: Maybe<Claim_Status_Mutation_Response>;
  /** delete single row from the table: "claim_status" */
  delete_claim_status_by_pk?: Maybe<Claim_Status>;
  /** delete data from the table: "configurations" */
  delete_configurations?: Maybe<Configurations_Mutation_Response>;
  /** delete single row from the table: "configurations" */
  delete_configurations_by_pk?: Maybe<Configurations>;
  /** delete data from the table: "notification_user_reads" */
  delete_notification_user_reads?: Maybe<Notification_User_Reads_Mutation_Response>;
  /** delete single row from the table: "notification_user_reads" */
  delete_notification_user_reads_by_pk?: Maybe<Notification_User_Reads>;
  /** delete data from the table: "notification_users" */
  delete_notification_users?: Maybe<Notification_Users_Mutation_Response>;
  /** delete single row from the table: "notification_users" */
  delete_notification_users_by_pk?: Maybe<Notification_Users>;
  /** delete data from the table: "orders" */
  delete_orders?: Maybe<Orders_Mutation_Response>;
  /** delete single row from the table: "orders" */
  delete_orders_by_pk?: Maybe<Orders>;
  /** delete data from the table: "posts" */
  delete_posts?: Maybe<Posts_Mutation_Response>;
  /** delete single row from the table: "posts" */
  delete_posts_by_pk?: Maybe<Posts>;
  /** delete data from the table: "privacy" */
  delete_privacy?: Maybe<Privacy_Mutation_Response>;
  /** delete single row from the table: "privacy" */
  delete_privacy_by_pk?: Maybe<Privacy>;
  /** delete data from the table: "reference_files" */
  delete_reference_files?: Maybe<Reference_Files_Mutation_Response>;
  /** delete single row from the table: "reference_files" */
  delete_reference_files_by_pk?: Maybe<Reference_Files>;
  /** delete data from the table: "request_status" */
  delete_request_status?: Maybe<Request_Status_Mutation_Response>;
  /** delete single row from the table: "request_status" */
  delete_request_status_by_pk?: Maybe<Request_Status>;
  /** delete data from the table: "system_roles" */
  delete_system_roles?: Maybe<System_Roles_Mutation_Response>;
  /** delete single row from the table: "system_roles" */
  delete_system_roles_by_pk?: Maybe<System_Roles>;
  /** delete data from the table: "system_user_profile" */
  delete_system_user_profile?: Maybe<System_User_Profile_Mutation_Response>;
  /** delete data from the table: "system_users" */
  delete_system_users?: Maybe<System_Users_Mutation_Response>;
  /** delete single row from the table: "system_users" */
  delete_system_users_by_pk?: Maybe<System_Users>;
  /** delete data from the table: "tags" */
  delete_tags?: Maybe<Tags_Mutation_Response>;
  /** delete single row from the table: "tags" */
  delete_tags_by_pk?: Maybe<Tags>;
  /** delete data from the table: "token_usage_logs" */
  delete_token_usage_logs?: Maybe<Token_Usage_Logs_Mutation_Response>;
  /** delete single row from the table: "token_usage_logs" */
  delete_token_usage_logs_by_pk?: Maybe<Token_Usage_Logs>;
  /** delete data from the table: "user_activities" */
  delete_user_activities?: Maybe<User_Activities_Mutation_Response>;
  /** delete single row from the table: "user_activities" */
  delete_user_activities_by_pk?: Maybe<User_Activities>;
  /** delete data from the table: "user_activity_types" */
  delete_user_activity_types?: Maybe<User_Activity_Types_Mutation_Response>;
  /** delete single row from the table: "user_activity_types" */
  delete_user_activity_types_by_pk?: Maybe<User_Activity_Types>;
  /** delete data from the table: "user_profile" */
  delete_user_profile?: Maybe<User_Profile_Mutation_Response>;
  /** delete data from the table: "users" */
  delete_users?: Maybe<Users_Mutation_Response>;
  /** delete single row from the table: "users" */
  delete_users_by_pk?: Maybe<Users>;
  editPost?: Maybe<MessageResponse>;
  generateAIStory?: Maybe<GenerateAiStoryOutput>;
  generateSignedUrl?: Maybe<SignedUrlOutput>;
  importAwardMany: MessageResponse;
  /** insert data into the table: "auth_method" */
  insert_auth_method?: Maybe<Auth_Method_Mutation_Response>;
  /** insert a single row into the table: "auth_method" */
  insert_auth_method_one?: Maybe<Auth_Method>;
  /** insert data into the table: "award_receiver_tags" */
  insert_award_receiver_tags?: Maybe<Award_Receiver_Tags_Mutation_Response>;
  /** insert a single row into the table: "award_receiver_tags" */
  insert_award_receiver_tags_one?: Maybe<Award_Receiver_Tags>;
  /** insert data into the table: "award_receivers" */
  insert_award_receivers?: Maybe<Award_Receivers_Mutation_Response>;
  /** insert a single row into the table: "award_receivers" */
  insert_award_receivers_one?: Maybe<Award_Receivers>;
  /** insert data into the table: "award_request_logs" */
  insert_award_request_logs?: Maybe<Award_Request_Logs_Mutation_Response>;
  /** insert a single row into the table: "award_request_logs" */
  insert_award_request_logs_one?: Maybe<Award_Request_Logs>;
  /** insert data into the table: "award_tags" */
  insert_award_tags?: Maybe<Award_Tags_Mutation_Response>;
  /** insert a single row into the table: "award_tags" */
  insert_award_tags_one?: Maybe<Award_Tags>;
  /** insert data into the table: "awards" */
  insert_awards?: Maybe<Awards_Mutation_Response>;
  /** insert a single row into the table: "awards" */
  insert_awards_one?: Maybe<Awards>;
  /** insert data into the table: "claim_status" */
  insert_claim_status?: Maybe<Claim_Status_Mutation_Response>;
  /** insert a single row into the table: "claim_status" */
  insert_claim_status_one?: Maybe<Claim_Status>;
  /** insert data into the table: "configurations" */
  insert_configurations?: Maybe<Configurations_Mutation_Response>;
  /** insert a single row into the table: "configurations" */
  insert_configurations_one?: Maybe<Configurations>;
  /** insert data into the table: "notification_user_reads" */
  insert_notification_user_reads?: Maybe<Notification_User_Reads_Mutation_Response>;
  /** insert a single row into the table: "notification_user_reads" */
  insert_notification_user_reads_one?: Maybe<Notification_User_Reads>;
  /** insert data into the table: "notification_users" */
  insert_notification_users?: Maybe<Notification_Users_Mutation_Response>;
  /** insert a single row into the table: "notification_users" */
  insert_notification_users_one?: Maybe<Notification_Users>;
  /** insert data into the table: "orders" */
  insert_orders?: Maybe<Orders_Mutation_Response>;
  /** insert a single row into the table: "orders" */
  insert_orders_one?: Maybe<Orders>;
  /** insert data into the table: "posts" */
  insert_posts?: Maybe<Posts_Mutation_Response>;
  /** insert a single row into the table: "posts" */
  insert_posts_one?: Maybe<Posts>;
  /** insert data into the table: "privacy" */
  insert_privacy?: Maybe<Privacy_Mutation_Response>;
  /** insert a single row into the table: "privacy" */
  insert_privacy_one?: Maybe<Privacy>;
  /** insert data into the table: "reference_files" */
  insert_reference_files?: Maybe<Reference_Files_Mutation_Response>;
  /** insert a single row into the table: "reference_files" */
  insert_reference_files_one?: Maybe<Reference_Files>;
  /** insert data into the table: "request_status" */
  insert_request_status?: Maybe<Request_Status_Mutation_Response>;
  /** insert a single row into the table: "request_status" */
  insert_request_status_one?: Maybe<Request_Status>;
  /** insert data into the table: "system_roles" */
  insert_system_roles?: Maybe<System_Roles_Mutation_Response>;
  /** insert a single row into the table: "system_roles" */
  insert_system_roles_one?: Maybe<System_Roles>;
  /** insert data into the table: "system_user_profile" */
  insert_system_user_profile?: Maybe<System_User_Profile_Mutation_Response>;
  /** insert a single row into the table: "system_user_profile" */
  insert_system_user_profile_one?: Maybe<System_User_Profile>;
  /** insert data into the table: "system_users" */
  insert_system_users?: Maybe<System_Users_Mutation_Response>;
  /** insert a single row into the table: "system_users" */
  insert_system_users_one?: Maybe<System_Users>;
  /** insert data into the table: "tags" */
  insert_tags?: Maybe<Tags_Mutation_Response>;
  /** insert a single row into the table: "tags" */
  insert_tags_one?: Maybe<Tags>;
  /** insert data into the table: "token_usage_logs" */
  insert_token_usage_logs?: Maybe<Token_Usage_Logs_Mutation_Response>;
  /** insert a single row into the table: "token_usage_logs" */
  insert_token_usage_logs_one?: Maybe<Token_Usage_Logs>;
  /** insert data into the table: "user_activities" */
  insert_user_activities?: Maybe<User_Activities_Mutation_Response>;
  /** insert a single row into the table: "user_activities" */
  insert_user_activities_one?: Maybe<User_Activities>;
  /** insert data into the table: "user_activity_types" */
  insert_user_activity_types?: Maybe<User_Activity_Types_Mutation_Response>;
  /** insert a single row into the table: "user_activity_types" */
  insert_user_activity_types_one?: Maybe<User_Activity_Types>;
  /** insert data into the table: "user_profile" */
  insert_user_profile?: Maybe<User_Profile_Mutation_Response>;
  /** insert a single row into the table: "user_profile" */
  insert_user_profile_one?: Maybe<User_Profile>;
  /** insert data into the table: "users" */
  insert_users?: Maybe<Users_Mutation_Response>;
  /** insert a single row into the table: "users" */
  insert_users_one?: Maybe<Users>;
  modifyPostRequest: MessageResponse;
  removeAwardFromCorner: MessageResponse;
  requestClaimAward: MessageResponse;
  requestEmailNewPassword: MessageResponse;
  updateAward: MessageResponse;
  updateMe: MessageResponse;
  updateOrder: MessageResponse;
  /** update data of the table: "auth_method" */
  update_auth_method?: Maybe<Auth_Method_Mutation_Response>;
  /** update single row of the table: "auth_method" */
  update_auth_method_by_pk?: Maybe<Auth_Method>;
  /** update multiples rows of table: "auth_method" */
  update_auth_method_many?: Maybe<Array<Maybe<Auth_Method_Mutation_Response>>>;
  /** update data of the table: "award_receiver_tags" */
  update_award_receiver_tags?: Maybe<Award_Receiver_Tags_Mutation_Response>;
  /** update single row of the table: "award_receiver_tags" */
  update_award_receiver_tags_by_pk?: Maybe<Award_Receiver_Tags>;
  /** update multiples rows of table: "award_receiver_tags" */
  update_award_receiver_tags_many?: Maybe<Array<Maybe<Award_Receiver_Tags_Mutation_Response>>>;
  /** update data of the table: "award_receivers" */
  update_award_receivers?: Maybe<Award_Receivers_Mutation_Response>;
  /** update single row of the table: "award_receivers" */
  update_award_receivers_by_pk?: Maybe<Award_Receivers>;
  /** update multiples rows of table: "award_receivers" */
  update_award_receivers_many?: Maybe<Array<Maybe<Award_Receivers_Mutation_Response>>>;
  /** update data of the table: "award_request_logs" */
  update_award_request_logs?: Maybe<Award_Request_Logs_Mutation_Response>;
  /** update single row of the table: "award_request_logs" */
  update_award_request_logs_by_pk?: Maybe<Award_Request_Logs>;
  /** update multiples rows of table: "award_request_logs" */
  update_award_request_logs_many?: Maybe<Array<Maybe<Award_Request_Logs_Mutation_Response>>>;
  /** update data of the table: "award_tags" */
  update_award_tags?: Maybe<Award_Tags_Mutation_Response>;
  /** update single row of the table: "award_tags" */
  update_award_tags_by_pk?: Maybe<Award_Tags>;
  /** update multiples rows of table: "award_tags" */
  update_award_tags_many?: Maybe<Array<Maybe<Award_Tags_Mutation_Response>>>;
  /** update data of the table: "awards" */
  update_awards?: Maybe<Awards_Mutation_Response>;
  /** update single row of the table: "awards" */
  update_awards_by_pk?: Maybe<Awards>;
  /** update multiples rows of table: "awards" */
  update_awards_many?: Maybe<Array<Maybe<Awards_Mutation_Response>>>;
  /** update data of the table: "claim_status" */
  update_claim_status?: Maybe<Claim_Status_Mutation_Response>;
  /** update single row of the table: "claim_status" */
  update_claim_status_by_pk?: Maybe<Claim_Status>;
  /** update multiples rows of table: "claim_status" */
  update_claim_status_many?: Maybe<Array<Maybe<Claim_Status_Mutation_Response>>>;
  /** update data of the table: "configurations" */
  update_configurations?: Maybe<Configurations_Mutation_Response>;
  /** update single row of the table: "configurations" */
  update_configurations_by_pk?: Maybe<Configurations>;
  /** update multiples rows of table: "configurations" */
  update_configurations_many?: Maybe<Array<Maybe<Configurations_Mutation_Response>>>;
  /** update data of the table: "notification_user_reads" */
  update_notification_user_reads?: Maybe<Notification_User_Reads_Mutation_Response>;
  /** update single row of the table: "notification_user_reads" */
  update_notification_user_reads_by_pk?: Maybe<Notification_User_Reads>;
  /** update multiples rows of table: "notification_user_reads" */
  update_notification_user_reads_many?: Maybe<Array<Maybe<Notification_User_Reads_Mutation_Response>>>;
  /** update data of the table: "notification_users" */
  update_notification_users?: Maybe<Notification_Users_Mutation_Response>;
  /** update single row of the table: "notification_users" */
  update_notification_users_by_pk?: Maybe<Notification_Users>;
  /** update multiples rows of table: "notification_users" */
  update_notification_users_many?: Maybe<Array<Maybe<Notification_Users_Mutation_Response>>>;
  /** update data of the table: "orders" */
  update_orders?: Maybe<Orders_Mutation_Response>;
  /** update single row of the table: "orders" */
  update_orders_by_pk?: Maybe<Orders>;
  /** update multiples rows of table: "orders" */
  update_orders_many?: Maybe<Array<Maybe<Orders_Mutation_Response>>>;
  /** update data of the table: "posts" */
  update_posts?: Maybe<Posts_Mutation_Response>;
  /** update single row of the table: "posts" */
  update_posts_by_pk?: Maybe<Posts>;
  /** update multiples rows of table: "posts" */
  update_posts_many?: Maybe<Array<Maybe<Posts_Mutation_Response>>>;
  /** update data of the table: "privacy" */
  update_privacy?: Maybe<Privacy_Mutation_Response>;
  /** update single row of the table: "privacy" */
  update_privacy_by_pk?: Maybe<Privacy>;
  /** update multiples rows of table: "privacy" */
  update_privacy_many?: Maybe<Array<Maybe<Privacy_Mutation_Response>>>;
  /** update data of the table: "reference_files" */
  update_reference_files?: Maybe<Reference_Files_Mutation_Response>;
  /** update single row of the table: "reference_files" */
  update_reference_files_by_pk?: Maybe<Reference_Files>;
  /** update multiples rows of table: "reference_files" */
  update_reference_files_many?: Maybe<Array<Maybe<Reference_Files_Mutation_Response>>>;
  /** update data of the table: "request_status" */
  update_request_status?: Maybe<Request_Status_Mutation_Response>;
  /** update single row of the table: "request_status" */
  update_request_status_by_pk?: Maybe<Request_Status>;
  /** update multiples rows of table: "request_status" */
  update_request_status_many?: Maybe<Array<Maybe<Request_Status_Mutation_Response>>>;
  /** update data of the table: "system_roles" */
  update_system_roles?: Maybe<System_Roles_Mutation_Response>;
  /** update single row of the table: "system_roles" */
  update_system_roles_by_pk?: Maybe<System_Roles>;
  /** update multiples rows of table: "system_roles" */
  update_system_roles_many?: Maybe<Array<Maybe<System_Roles_Mutation_Response>>>;
  /** update data of the table: "system_user_profile" */
  update_system_user_profile?: Maybe<System_User_Profile_Mutation_Response>;
  /** update multiples rows of table: "system_user_profile" */
  update_system_user_profile_many?: Maybe<Array<Maybe<System_User_Profile_Mutation_Response>>>;
  /** update data of the table: "system_users" */
  update_system_users?: Maybe<System_Users_Mutation_Response>;
  /** update single row of the table: "system_users" */
  update_system_users_by_pk?: Maybe<System_Users>;
  /** update multiples rows of table: "system_users" */
  update_system_users_many?: Maybe<Array<Maybe<System_Users_Mutation_Response>>>;
  /** update data of the table: "tags" */
  update_tags?: Maybe<Tags_Mutation_Response>;
  /** update single row of the table: "tags" */
  update_tags_by_pk?: Maybe<Tags>;
  /** update multiples rows of table: "tags" */
  update_tags_many?: Maybe<Array<Maybe<Tags_Mutation_Response>>>;
  /** update data of the table: "token_usage_logs" */
  update_token_usage_logs?: Maybe<Token_Usage_Logs_Mutation_Response>;
  /** update single row of the table: "token_usage_logs" */
  update_token_usage_logs_by_pk?: Maybe<Token_Usage_Logs>;
  /** update multiples rows of table: "token_usage_logs" */
  update_token_usage_logs_many?: Maybe<Array<Maybe<Token_Usage_Logs_Mutation_Response>>>;
  /** update data of the table: "user_activities" */
  update_user_activities?: Maybe<User_Activities_Mutation_Response>;
  /** update single row of the table: "user_activities" */
  update_user_activities_by_pk?: Maybe<User_Activities>;
  /** update multiples rows of table: "user_activities" */
  update_user_activities_many?: Maybe<Array<Maybe<User_Activities_Mutation_Response>>>;
  /** update data of the table: "user_activity_types" */
  update_user_activity_types?: Maybe<User_Activity_Types_Mutation_Response>;
  /** update single row of the table: "user_activity_types" */
  update_user_activity_types_by_pk?: Maybe<User_Activity_Types>;
  /** update multiples rows of table: "user_activity_types" */
  update_user_activity_types_many?: Maybe<Array<Maybe<User_Activity_Types_Mutation_Response>>>;
  /** update data of the table: "user_profile" */
  update_user_profile?: Maybe<User_Profile_Mutation_Response>;
  /** update multiples rows of table: "user_profile" */
  update_user_profile_many?: Maybe<Array<Maybe<User_Profile_Mutation_Response>>>;
  /** update data of the table: "users" */
  update_users?: Maybe<Users_Mutation_Response>;
  /** update single row of the table: "users" */
  update_users_by_pk?: Maybe<Users>;
  /** update multiples rows of table: "users" */
  update_users_many?: Maybe<Array<Maybe<Users_Mutation_Response>>>;
  upsertTag: MessageResponse;
  upsertUserAwardTag: MessageResponse;
};


/** mutation root */
export type Mutation_RootActionBlockUserArgs = {
  form: BlockUserInput;
};


/** mutation root */
export type Mutation_RootActionChangeSystemUserPasswordArgs = {
  form: ChangeSystemUserPasswordInput;
};


/** mutation root */
export type Mutation_RootActionCreateSystemUserArgs = {
  form: CreateSystemUserInput;
};


/** mutation root */
export type Mutation_RootActionDeleteSystemUserArgs = {
  form: DeleteSystemUserInput;
};


/** mutation root */
export type Mutation_RootActionDeleteUserArgs = {
  form: DeleteUserInput;
};


/** mutation root */
export type Mutation_RootActionUpdateSystemUserArgs = {
  form: UpdateSystemUserInput;
};


/** mutation root */
export type Mutation_RootActionUpdateUserArgs = {
  form: UpdateUserInput;
};


/** mutation root */
export type Mutation_RootAdminUpsertAwardTagArgs = {
  form: AdminUpsertAwardTagInput;
};


/** mutation root */
export type Mutation_RootApproveClaimRequestArgs = {
  form: ApproveClaimRequestInput;
};


/** mutation root */
export type Mutation_RootClaimAwardArgs = {
  form: ClaimAwardInput;
};


/** mutation root */
export type Mutation_RootCreateOrderArgs = {
  form: CreateOrderInput;
};


/** mutation root */
export type Mutation_RootCreatePostArgs = {
  form: CreatePostInput;
};


/** mutation root */
export type Mutation_RootDeleteAwardArgs = {
  form: DeleteAwardInput;
};


/** mutation root */
export type Mutation_RootDeleteOrderArgs = {
  form: DeleteOrderInput;
};


/** mutation root */
export type Mutation_RootDeletePostArgs = {
  form: DeletePostInput;
};


/** mutation root */
export type Mutation_RootDelete_Auth_MethodArgs = {
  where: Auth_Method_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Auth_Method_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Award_Receiver_TagsArgs = {
  where: Award_Receiver_Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Award_Receiver_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Award_ReceiversArgs = {
  where: Award_Receivers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Award_Receivers_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Award_Request_LogsArgs = {
  where: Award_Request_Logs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Award_Request_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Award_TagsArgs = {
  where: Award_Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Award_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_AwardsArgs = {
  where: Awards_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Awards_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Claim_StatusArgs = {
  where: Claim_Status_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Claim_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_ConfigurationsArgs = {
  where: Configurations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Configurations_By_PkArgs = {
  key: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Notification_User_ReadsArgs = {
  where: Notification_User_Reads_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Notification_User_Reads_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Notification_UsersArgs = {
  where: Notification_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Notification_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_OrdersArgs = {
  where: Orders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Orders_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_PostsArgs = {
  where: Posts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Posts_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_PrivacyArgs = {
  where: Privacy_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Privacy_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Reference_FilesArgs = {
  where: Reference_Files_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Reference_Files_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Request_StatusArgs = {
  where: Request_Status_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Request_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_System_RolesArgs = {
  where: System_Roles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_System_Roles_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_System_User_ProfileArgs = {
  where: System_User_Profile_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_System_UsersArgs = {
  where: System_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_System_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_TagsArgs = {
  where: Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Token_Usage_LogsArgs = {
  where: Token_Usage_Logs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Token_Usage_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_User_ActivitiesArgs = {
  where: User_Activities_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_User_Activities_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_User_Activity_TypesArgs = {
  where: User_Activity_Types_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_User_Activity_Types_By_PkArgs = {
  id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_User_ProfileArgs = {
  where: User_Profile_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_UsersArgs = {
  where: Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootEditPostArgs = {
  form: EditPostInput;
};


/** mutation root */
export type Mutation_RootGenerateAiStoryArgs = {
  form: GenerateAiStoryInput;
};


/** mutation root */
export type Mutation_RootGenerateSignedUrlArgs = {
  form: SignedUrlInput;
};


/** mutation root */
export type Mutation_RootImportAwardManyArgs = {
  form: ImportAwardManyInput;
};


/** mutation root */
export type Mutation_RootInsert_Auth_MethodArgs = {
  objects: Array<Auth_Method_Insert_Input>;
  on_conflict?: InputMaybe<Auth_Method_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Auth_Method_OneArgs = {
  object: Auth_Method_Insert_Input;
  on_conflict?: InputMaybe<Auth_Method_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Receiver_TagsArgs = {
  objects: Array<Award_Receiver_Tags_Insert_Input>;
  on_conflict?: InputMaybe<Award_Receiver_Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Receiver_Tags_OneArgs = {
  object: Award_Receiver_Tags_Insert_Input;
  on_conflict?: InputMaybe<Award_Receiver_Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_ReceiversArgs = {
  objects: Array<Award_Receivers_Insert_Input>;
  on_conflict?: InputMaybe<Award_Receivers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Receivers_OneArgs = {
  object: Award_Receivers_Insert_Input;
  on_conflict?: InputMaybe<Award_Receivers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Request_LogsArgs = {
  objects: Array<Award_Request_Logs_Insert_Input>;
  on_conflict?: InputMaybe<Award_Request_Logs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Request_Logs_OneArgs = {
  object: Award_Request_Logs_Insert_Input;
  on_conflict?: InputMaybe<Award_Request_Logs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_TagsArgs = {
  objects: Array<Award_Tags_Insert_Input>;
  on_conflict?: InputMaybe<Award_Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Award_Tags_OneArgs = {
  object: Award_Tags_Insert_Input;
  on_conflict?: InputMaybe<Award_Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_AwardsArgs = {
  objects: Array<Awards_Insert_Input>;
  on_conflict?: InputMaybe<Awards_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Awards_OneArgs = {
  object: Awards_Insert_Input;
  on_conflict?: InputMaybe<Awards_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Claim_StatusArgs = {
  objects: Array<Claim_Status_Insert_Input>;
  on_conflict?: InputMaybe<Claim_Status_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Claim_Status_OneArgs = {
  object: Claim_Status_Insert_Input;
  on_conflict?: InputMaybe<Claim_Status_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_ConfigurationsArgs = {
  objects: Array<Configurations_Insert_Input>;
  on_conflict?: InputMaybe<Configurations_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Configurations_OneArgs = {
  object: Configurations_Insert_Input;
  on_conflict?: InputMaybe<Configurations_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Notification_User_ReadsArgs = {
  objects: Array<Notification_User_Reads_Insert_Input>;
  on_conflict?: InputMaybe<Notification_User_Reads_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Notification_User_Reads_OneArgs = {
  object: Notification_User_Reads_Insert_Input;
  on_conflict?: InputMaybe<Notification_User_Reads_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Notification_UsersArgs = {
  objects: Array<Notification_Users_Insert_Input>;
  on_conflict?: InputMaybe<Notification_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Notification_Users_OneArgs = {
  object: Notification_Users_Insert_Input;
  on_conflict?: InputMaybe<Notification_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_OrdersArgs = {
  objects: Array<Orders_Insert_Input>;
  on_conflict?: InputMaybe<Orders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Orders_OneArgs = {
  object: Orders_Insert_Input;
  on_conflict?: InputMaybe<Orders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_PostsArgs = {
  objects: Array<Posts_Insert_Input>;
  on_conflict?: InputMaybe<Posts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Posts_OneArgs = {
  object: Posts_Insert_Input;
  on_conflict?: InputMaybe<Posts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_PrivacyArgs = {
  objects: Array<Privacy_Insert_Input>;
  on_conflict?: InputMaybe<Privacy_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Privacy_OneArgs = {
  object: Privacy_Insert_Input;
  on_conflict?: InputMaybe<Privacy_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Reference_FilesArgs = {
  objects: Array<Reference_Files_Insert_Input>;
  on_conflict?: InputMaybe<Reference_Files_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Reference_Files_OneArgs = {
  object: Reference_Files_Insert_Input;
  on_conflict?: InputMaybe<Reference_Files_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Request_StatusArgs = {
  objects: Array<Request_Status_Insert_Input>;
  on_conflict?: InputMaybe<Request_Status_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Request_Status_OneArgs = {
  object: Request_Status_Insert_Input;
  on_conflict?: InputMaybe<Request_Status_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_System_RolesArgs = {
  objects: Array<System_Roles_Insert_Input>;
  on_conflict?: InputMaybe<System_Roles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_System_Roles_OneArgs = {
  object: System_Roles_Insert_Input;
  on_conflict?: InputMaybe<System_Roles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_System_User_ProfileArgs = {
  objects: Array<System_User_Profile_Insert_Input>;
};


/** mutation root */
export type Mutation_RootInsert_System_User_Profile_OneArgs = {
  object: System_User_Profile_Insert_Input;
};


/** mutation root */
export type Mutation_RootInsert_System_UsersArgs = {
  objects: Array<System_Users_Insert_Input>;
  on_conflict?: InputMaybe<System_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_System_Users_OneArgs = {
  object: System_Users_Insert_Input;
  on_conflict?: InputMaybe<System_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_TagsArgs = {
  objects: Array<Tags_Insert_Input>;
  on_conflict?: InputMaybe<Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Tags_OneArgs = {
  object: Tags_Insert_Input;
  on_conflict?: InputMaybe<Tags_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Token_Usage_LogsArgs = {
  objects: Array<Token_Usage_Logs_Insert_Input>;
  on_conflict?: InputMaybe<Token_Usage_Logs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Token_Usage_Logs_OneArgs = {
  object: Token_Usage_Logs_Insert_Input;
  on_conflict?: InputMaybe<Token_Usage_Logs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_User_ActivitiesArgs = {
  objects: Array<User_Activities_Insert_Input>;
  on_conflict?: InputMaybe<User_Activities_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_User_Activities_OneArgs = {
  object: User_Activities_Insert_Input;
  on_conflict?: InputMaybe<User_Activities_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_User_Activity_TypesArgs = {
  objects: Array<User_Activity_Types_Insert_Input>;
  on_conflict?: InputMaybe<User_Activity_Types_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_User_Activity_Types_OneArgs = {
  object: User_Activity_Types_Insert_Input;
  on_conflict?: InputMaybe<User_Activity_Types_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_User_ProfileArgs = {
  objects: Array<User_Profile_Insert_Input>;
};


/** mutation root */
export type Mutation_RootInsert_User_Profile_OneArgs = {
  object: User_Profile_Insert_Input;
};


/** mutation root */
export type Mutation_RootInsert_UsersArgs = {
  objects: Array<Users_Insert_Input>;
  on_conflict?: InputMaybe<Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Users_OneArgs = {
  object: Users_Insert_Input;
  on_conflict?: InputMaybe<Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootModifyPostRequestArgs = {
  form: ModifyPostRequestInput;
};


/** mutation root */
export type Mutation_RootRemoveAwardFromCornerArgs = {
  form: RemoveAwardFromCornerInput;
};


/** mutation root */
export type Mutation_RootRequestClaimAwardArgs = {
  form: RequestClaimAwardInput;
};


/** mutation root */
export type Mutation_RootRequestEmailNewPasswordArgs = {
  form: RequestEmailNewPasswordInput;
};


/** mutation root */
export type Mutation_RootUpdateAwardArgs = {
  form: UpdateAwardInput;
};


/** mutation root */
export type Mutation_RootUpdateMeArgs = {
  form: UpdateMeInput;
};


/** mutation root */
export type Mutation_RootUpdateOrderArgs = {
  form: UpdateOrderInput;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_MethodArgs = {
  _set?: InputMaybe<Auth_Method_Set_Input>;
  where: Auth_Method_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_Method_By_PkArgs = {
  _set?: InputMaybe<Auth_Method_Set_Input>;
  pk_columns: Auth_Method_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Auth_Method_ManyArgs = {
  updates: Array<Auth_Method_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Receiver_TagsArgs = {
  _set?: InputMaybe<Award_Receiver_Tags_Set_Input>;
  where: Award_Receiver_Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Receiver_Tags_By_PkArgs = {
  _set?: InputMaybe<Award_Receiver_Tags_Set_Input>;
  pk_columns: Award_Receiver_Tags_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Receiver_Tags_ManyArgs = {
  updates: Array<Award_Receiver_Tags_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Award_ReceiversArgs = {
  _set?: InputMaybe<Award_Receivers_Set_Input>;
  where: Award_Receivers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Receivers_By_PkArgs = {
  _set?: InputMaybe<Award_Receivers_Set_Input>;
  pk_columns: Award_Receivers_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Receivers_ManyArgs = {
  updates: Array<Award_Receivers_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Request_LogsArgs = {
  _set?: InputMaybe<Award_Request_Logs_Set_Input>;
  where: Award_Request_Logs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Request_Logs_By_PkArgs = {
  _set?: InputMaybe<Award_Request_Logs_Set_Input>;
  pk_columns: Award_Request_Logs_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Request_Logs_ManyArgs = {
  updates: Array<Award_Request_Logs_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Award_TagsArgs = {
  _set?: InputMaybe<Award_Tags_Set_Input>;
  where: Award_Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Tags_By_PkArgs = {
  _set?: InputMaybe<Award_Tags_Set_Input>;
  pk_columns: Award_Tags_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Award_Tags_ManyArgs = {
  updates: Array<Award_Tags_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AwardsArgs = {
  _inc?: InputMaybe<Awards_Inc_Input>;
  _set?: InputMaybe<Awards_Set_Input>;
  where: Awards_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Awards_By_PkArgs = {
  _inc?: InputMaybe<Awards_Inc_Input>;
  _set?: InputMaybe<Awards_Set_Input>;
  pk_columns: Awards_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Awards_ManyArgs = {
  updates: Array<Awards_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Claim_StatusArgs = {
  _append?: InputMaybe<Claim_Status_Append_Input>;
  _delete_at_path?: InputMaybe<Claim_Status_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Claim_Status_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Claim_Status_Delete_Key_Input>;
  _prepend?: InputMaybe<Claim_Status_Prepend_Input>;
  _set?: InputMaybe<Claim_Status_Set_Input>;
  where: Claim_Status_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Claim_Status_By_PkArgs = {
  _append?: InputMaybe<Claim_Status_Append_Input>;
  _delete_at_path?: InputMaybe<Claim_Status_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Claim_Status_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Claim_Status_Delete_Key_Input>;
  _prepend?: InputMaybe<Claim_Status_Prepend_Input>;
  _set?: InputMaybe<Claim_Status_Set_Input>;
  pk_columns: Claim_Status_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Claim_Status_ManyArgs = {
  updates: Array<Claim_Status_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_ConfigurationsArgs = {
  _set?: InputMaybe<Configurations_Set_Input>;
  where: Configurations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Configurations_By_PkArgs = {
  _set?: InputMaybe<Configurations_Set_Input>;
  pk_columns: Configurations_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Configurations_ManyArgs = {
  updates: Array<Configurations_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_User_ReadsArgs = {
  _set?: InputMaybe<Notification_User_Reads_Set_Input>;
  where: Notification_User_Reads_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_User_Reads_By_PkArgs = {
  _set?: InputMaybe<Notification_User_Reads_Set_Input>;
  pk_columns: Notification_User_Reads_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_User_Reads_ManyArgs = {
  updates: Array<Notification_User_Reads_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_UsersArgs = {
  _append?: InputMaybe<Notification_Users_Append_Input>;
  _delete_at_path?: InputMaybe<Notification_Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Notification_Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Notification_Users_Delete_Key_Input>;
  _prepend?: InputMaybe<Notification_Users_Prepend_Input>;
  _set?: InputMaybe<Notification_Users_Set_Input>;
  where: Notification_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_Users_By_PkArgs = {
  _append?: InputMaybe<Notification_Users_Append_Input>;
  _delete_at_path?: InputMaybe<Notification_Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Notification_Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Notification_Users_Delete_Key_Input>;
  _prepend?: InputMaybe<Notification_Users_Prepend_Input>;
  _set?: InputMaybe<Notification_Users_Set_Input>;
  pk_columns: Notification_Users_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Notification_Users_ManyArgs = {
  updates: Array<Notification_Users_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_OrdersArgs = {
  _inc?: InputMaybe<Orders_Inc_Input>;
  _set?: InputMaybe<Orders_Set_Input>;
  where: Orders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Orders_By_PkArgs = {
  _inc?: InputMaybe<Orders_Inc_Input>;
  _set?: InputMaybe<Orders_Set_Input>;
  pk_columns: Orders_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Orders_ManyArgs = {
  updates: Array<Orders_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_PostsArgs = {
  _set?: InputMaybe<Posts_Set_Input>;
  where: Posts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Posts_By_PkArgs = {
  _set?: InputMaybe<Posts_Set_Input>;
  pk_columns: Posts_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Posts_ManyArgs = {
  updates: Array<Posts_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_PrivacyArgs = {
  _append?: InputMaybe<Privacy_Append_Input>;
  _delete_at_path?: InputMaybe<Privacy_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Privacy_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Privacy_Delete_Key_Input>;
  _prepend?: InputMaybe<Privacy_Prepend_Input>;
  _set?: InputMaybe<Privacy_Set_Input>;
  where: Privacy_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Privacy_By_PkArgs = {
  _append?: InputMaybe<Privacy_Append_Input>;
  _delete_at_path?: InputMaybe<Privacy_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Privacy_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Privacy_Delete_Key_Input>;
  _prepend?: InputMaybe<Privacy_Prepend_Input>;
  _set?: InputMaybe<Privacy_Set_Input>;
  pk_columns: Privacy_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Privacy_ManyArgs = {
  updates: Array<Privacy_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Reference_FilesArgs = {
  _inc?: InputMaybe<Reference_Files_Inc_Input>;
  _set?: InputMaybe<Reference_Files_Set_Input>;
  where: Reference_Files_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Reference_Files_By_PkArgs = {
  _inc?: InputMaybe<Reference_Files_Inc_Input>;
  _set?: InputMaybe<Reference_Files_Set_Input>;
  pk_columns: Reference_Files_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Reference_Files_ManyArgs = {
  updates: Array<Reference_Files_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Request_StatusArgs = {
  _append?: InputMaybe<Request_Status_Append_Input>;
  _delete_at_path?: InputMaybe<Request_Status_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Request_Status_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Request_Status_Delete_Key_Input>;
  _prepend?: InputMaybe<Request_Status_Prepend_Input>;
  _set?: InputMaybe<Request_Status_Set_Input>;
  where: Request_Status_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Request_Status_By_PkArgs = {
  _append?: InputMaybe<Request_Status_Append_Input>;
  _delete_at_path?: InputMaybe<Request_Status_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Request_Status_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Request_Status_Delete_Key_Input>;
  _prepend?: InputMaybe<Request_Status_Prepend_Input>;
  _set?: InputMaybe<Request_Status_Set_Input>;
  pk_columns: Request_Status_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Request_Status_ManyArgs = {
  updates: Array<Request_Status_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_System_RolesArgs = {
  _append?: InputMaybe<System_Roles_Append_Input>;
  _delete_at_path?: InputMaybe<System_Roles_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<System_Roles_Delete_Elem_Input>;
  _delete_key?: InputMaybe<System_Roles_Delete_Key_Input>;
  _prepend?: InputMaybe<System_Roles_Prepend_Input>;
  _set?: InputMaybe<System_Roles_Set_Input>;
  where: System_Roles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_System_Roles_By_PkArgs = {
  _append?: InputMaybe<System_Roles_Append_Input>;
  _delete_at_path?: InputMaybe<System_Roles_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<System_Roles_Delete_Elem_Input>;
  _delete_key?: InputMaybe<System_Roles_Delete_Key_Input>;
  _prepend?: InputMaybe<System_Roles_Prepend_Input>;
  _set?: InputMaybe<System_Roles_Set_Input>;
  pk_columns: System_Roles_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_System_Roles_ManyArgs = {
  updates: Array<System_Roles_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_System_User_ProfileArgs = {
  _set?: InputMaybe<System_User_Profile_Set_Input>;
  where: System_User_Profile_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_System_User_Profile_ManyArgs = {
  updates: Array<System_User_Profile_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_System_UsersArgs = {
  _set?: InputMaybe<System_Users_Set_Input>;
  where: System_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_System_Users_By_PkArgs = {
  _set?: InputMaybe<System_Users_Set_Input>;
  pk_columns: System_Users_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_System_Users_ManyArgs = {
  updates: Array<System_Users_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_TagsArgs = {
  _set?: InputMaybe<Tags_Set_Input>;
  where: Tags_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Tags_By_PkArgs = {
  _set?: InputMaybe<Tags_Set_Input>;
  pk_columns: Tags_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Tags_ManyArgs = {
  updates: Array<Tags_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Token_Usage_LogsArgs = {
  _append?: InputMaybe<Token_Usage_Logs_Append_Input>;
  _delete_at_path?: InputMaybe<Token_Usage_Logs_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Token_Usage_Logs_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Token_Usage_Logs_Delete_Key_Input>;
  _inc?: InputMaybe<Token_Usage_Logs_Inc_Input>;
  _prepend?: InputMaybe<Token_Usage_Logs_Prepend_Input>;
  _set?: InputMaybe<Token_Usage_Logs_Set_Input>;
  where: Token_Usage_Logs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Token_Usage_Logs_By_PkArgs = {
  _append?: InputMaybe<Token_Usage_Logs_Append_Input>;
  _delete_at_path?: InputMaybe<Token_Usage_Logs_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Token_Usage_Logs_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Token_Usage_Logs_Delete_Key_Input>;
  _inc?: InputMaybe<Token_Usage_Logs_Inc_Input>;
  _prepend?: InputMaybe<Token_Usage_Logs_Prepend_Input>;
  _set?: InputMaybe<Token_Usage_Logs_Set_Input>;
  pk_columns: Token_Usage_Logs_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Token_Usage_Logs_ManyArgs = {
  updates: Array<Token_Usage_Logs_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_User_ActivitiesArgs = {
  _set?: InputMaybe<User_Activities_Set_Input>;
  where: User_Activities_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_User_Activities_By_PkArgs = {
  _set?: InputMaybe<User_Activities_Set_Input>;
  pk_columns: User_Activities_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_User_Activities_ManyArgs = {
  updates: Array<User_Activities_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_User_Activity_TypesArgs = {
  _set?: InputMaybe<User_Activity_Types_Set_Input>;
  where: User_Activity_Types_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_User_Activity_Types_By_PkArgs = {
  _set?: InputMaybe<User_Activity_Types_Set_Input>;
  pk_columns: User_Activity_Types_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_User_Activity_Types_ManyArgs = {
  updates: Array<User_Activity_Types_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_User_ProfileArgs = {
  _append?: InputMaybe<User_Profile_Append_Input>;
  _delete_at_path?: InputMaybe<User_Profile_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<User_Profile_Delete_Elem_Input>;
  _delete_key?: InputMaybe<User_Profile_Delete_Key_Input>;
  _prepend?: InputMaybe<User_Profile_Prepend_Input>;
  _set?: InputMaybe<User_Profile_Set_Input>;
  where: User_Profile_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_User_Profile_ManyArgs = {
  updates: Array<User_Profile_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_UsersArgs = {
  _append?: InputMaybe<Users_Append_Input>;
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  _inc?: InputMaybe<Users_Inc_Input>;
  _prepend?: InputMaybe<Users_Prepend_Input>;
  _set?: InputMaybe<Users_Set_Input>;
  where: Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Users_By_PkArgs = {
  _append?: InputMaybe<Users_Append_Input>;
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  _inc?: InputMaybe<Users_Inc_Input>;
  _prepend?: InputMaybe<Users_Prepend_Input>;
  _set?: InputMaybe<Users_Set_Input>;
  pk_columns: Users_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Users_ManyArgs = {
  updates: Array<Users_Updates>;
};


/** mutation root */
export type Mutation_RootUpsertTagArgs = {
  form: UpsertTagInput;
};


/** mutation root */
export type Mutation_RootUpsertUserAwardTagArgs = {
  form: UpsertUserAwardTagInput;
};

/** columns and relationships of "notification_user_reads" */
export type Notification_User_Reads = {
  __typename?: 'notification_user_reads';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  /** An object relationship */
  notification?: Maybe<Notification_Users>;
  notificationId?: Maybe<Scalars['uuid']['output']>;
  readAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** aggregated selection of "notification_user_reads" */
export type Notification_User_Reads_Aggregate = {
  __typename?: 'notification_user_reads_aggregate';
  aggregate?: Maybe<Notification_User_Reads_Aggregate_Fields>;
  nodes: Array<Notification_User_Reads>;
};

export type Notification_User_Reads_Aggregate_Bool_Exp = {
  count?: InputMaybe<Notification_User_Reads_Aggregate_Bool_Exp_Count>;
};

export type Notification_User_Reads_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Notification_User_Reads_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "notification_user_reads" */
export type Notification_User_Reads_Aggregate_Fields = {
  __typename?: 'notification_user_reads_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Notification_User_Reads_Max_Fields>;
  min?: Maybe<Notification_User_Reads_Min_Fields>;
};


/** aggregate fields of "notification_user_reads" */
export type Notification_User_Reads_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "notification_user_reads" */
export type Notification_User_Reads_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Notification_User_Reads_Max_Order_By>;
  min?: InputMaybe<Notification_User_Reads_Min_Order_By>;
};

/** input type for inserting array relation for remote table "notification_user_reads" */
export type Notification_User_Reads_Arr_Rel_Insert_Input = {
  data: Array<Notification_User_Reads_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Notification_User_Reads_On_Conflict>;
};

/** Boolean expression to filter rows from the table "notification_user_reads". All fields are combined with a logical 'AND'. */
export type Notification_User_Reads_Bool_Exp = {
  _and?: InputMaybe<Array<Notification_User_Reads_Bool_Exp>>;
  _not?: InputMaybe<Notification_User_Reads_Bool_Exp>;
  _or?: InputMaybe<Array<Notification_User_Reads_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  notification?: InputMaybe<Notification_Users_Bool_Exp>;
  notificationId?: InputMaybe<Uuid_Comparison_Exp>;
  readAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "notification_user_reads" */
export type Notification_User_Reads_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'notification_reads_pkey';

/** input type for inserting data into table "notification_user_reads" */
export type Notification_User_Reads_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  notification?: InputMaybe<Notification_Users_Obj_Rel_Insert_Input>;
  notificationId?: InputMaybe<Scalars['uuid']['input']>;
  readAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Notification_User_Reads_Max_Fields = {
  __typename?: 'notification_user_reads_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  notificationId?: Maybe<Scalars['uuid']['output']>;
  readAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "notification_user_reads" */
export type Notification_User_Reads_Max_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  notificationId?: InputMaybe<Order_By>;
  readAt?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Notification_User_Reads_Min_Fields = {
  __typename?: 'notification_user_reads_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  notificationId?: Maybe<Scalars['uuid']['output']>;
  readAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "notification_user_reads" */
export type Notification_User_Reads_Min_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  notificationId?: InputMaybe<Order_By>;
  readAt?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "notification_user_reads" */
export type Notification_User_Reads_Mutation_Response = {
  __typename?: 'notification_user_reads_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Notification_User_Reads>;
};

/** on_conflict condition type for table "notification_user_reads" */
export type Notification_User_Reads_On_Conflict = {
  constraint: Notification_User_Reads_Constraint;
  update_columns?: Array<Notification_User_Reads_Update_Column>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};

/** Ordering options when selecting data from "notification_user_reads". */
export type Notification_User_Reads_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  notification?: InputMaybe<Notification_Users_Order_By>;
  notificationId?: InputMaybe<Order_By>;
  readAt?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: notification_user_reads */
export type Notification_User_Reads_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "notification_user_reads" */
export type Notification_User_Reads_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'id'
  /** column name */
  | 'notificationId'
  /** column name */
  | 'readAt'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'userId';

/** input type for updating data in table "notification_user_reads" */
export type Notification_User_Reads_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  notificationId?: InputMaybe<Scalars['uuid']['input']>;
  readAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "notification_user_reads" */
export type Notification_User_Reads_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Notification_User_Reads_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Notification_User_Reads_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  notificationId?: InputMaybe<Scalars['uuid']['input']>;
  readAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "notification_user_reads" */
export type Notification_User_Reads_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'id'
  /** column name */
  | 'notificationId'
  /** column name */
  | 'readAt'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'userId';

export type Notification_User_Reads_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Notification_User_Reads_Set_Input>;
  /** filter the rows which have to be updated */
  where: Notification_User_Reads_Bool_Exp;
};

/** columns and relationships of "notification_users" */
export type Notification_Users = {
  __typename?: 'notification_users';
  appOnesignalId?: Maybe<Scalars['String']['output']>;
  appOnesignalResponse?: Maybe<Scalars['jsonb']['output']>;
  appReceiverIds?: Maybe<Scalars['jsonb']['output']>;
  content?: Maybe<Scalars['jsonb']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy: Scalars['uuid']['output'];
  exceptionType?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isPush: Scalars['Boolean']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  notificationType: Scalars['String']['output'];
  receiverIds: Scalars['jsonb']['output'];
  referenceId: Scalars['uuid']['output'];
  referenceTo?: Maybe<Scalars['String']['output']>;
  sendTime: Scalars['timestamptz']['output'];
  senderId?: Maybe<Scalars['uuid']['output']>;
  status: Scalars['String']['output'];
  subtitle?: Maybe<Scalars['jsonb']['output']>;
  target: Scalars['String']['output'];
  title?: Maybe<Scalars['jsonb']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An array relationship */
  userReads: Array<Notification_User_Reads>;
  /** An aggregate relationship */
  userReads_aggregate: Notification_User_Reads_Aggregate;
  webOnesignalId?: Maybe<Scalars['String']['output']>;
  webOnesignalResponse?: Maybe<Scalars['jsonb']['output']>;
  webReceiverIds?: Maybe<Scalars['jsonb']['output']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersAppOnesignalResponseArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersAppReceiverIdsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersContentArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersReceiverIdsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersSubtitleArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersTitleArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersUserReadsArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersUserReads_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersWebOnesignalResponseArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "notification_users" */
export type Notification_UsersWebReceiverIdsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "notification_users" */
export type Notification_Users_Aggregate = {
  __typename?: 'notification_users_aggregate';
  aggregate?: Maybe<Notification_Users_Aggregate_Fields>;
  nodes: Array<Notification_Users>;
};

/** aggregate fields of "notification_users" */
export type Notification_Users_Aggregate_Fields = {
  __typename?: 'notification_users_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Notification_Users_Max_Fields>;
  min?: Maybe<Notification_Users_Min_Fields>;
};


/** aggregate fields of "notification_users" */
export type Notification_Users_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Notification_Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Notification_Users_Append_Input = {
  appOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  appReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  content?: InputMaybe<Scalars['jsonb']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  receiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  subtitle?: InputMaybe<Scalars['jsonb']['input']>;
  title?: InputMaybe<Scalars['jsonb']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  webReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "notification_users". All fields are combined with a logical 'AND'. */
export type Notification_Users_Bool_Exp = {
  _and?: InputMaybe<Array<Notification_Users_Bool_Exp>>;
  _not?: InputMaybe<Notification_Users_Bool_Exp>;
  _or?: InputMaybe<Array<Notification_Users_Bool_Exp>>;
  appOnesignalId?: InputMaybe<String_Comparison_Exp>;
  appOnesignalResponse?: InputMaybe<Jsonb_Comparison_Exp>;
  appReceiverIds?: InputMaybe<Jsonb_Comparison_Exp>;
  content?: InputMaybe<Jsonb_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  exceptionType?: InputMaybe<String_Comparison_Exp>;
  icon?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  image?: InputMaybe<String_Comparison_Exp>;
  isPush?: InputMaybe<Boolean_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  notificationType?: InputMaybe<String_Comparison_Exp>;
  receiverIds?: InputMaybe<Jsonb_Comparison_Exp>;
  referenceId?: InputMaybe<Uuid_Comparison_Exp>;
  referenceTo?: InputMaybe<String_Comparison_Exp>;
  sendTime?: InputMaybe<Timestamptz_Comparison_Exp>;
  senderId?: InputMaybe<Uuid_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  subtitle?: InputMaybe<Jsonb_Comparison_Exp>;
  target?: InputMaybe<String_Comparison_Exp>;
  title?: InputMaybe<Jsonb_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  userReads?: InputMaybe<Notification_User_Reads_Bool_Exp>;
  userReads_aggregate?: InputMaybe<Notification_User_Reads_Aggregate_Bool_Exp>;
  webOnesignalId?: InputMaybe<String_Comparison_Exp>;
  webOnesignalResponse?: InputMaybe<Jsonb_Comparison_Exp>;
  webReceiverIds?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "notification_users" */
export type Notification_Users_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'notifications_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Notification_Users_Delete_At_Path_Input = {
  appOnesignalResponse?: InputMaybe<Array<Scalars['String']['input']>>;
  appReceiverIds?: InputMaybe<Array<Scalars['String']['input']>>;
  content?: InputMaybe<Array<Scalars['String']['input']>>;
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
  receiverIds?: InputMaybe<Array<Scalars['String']['input']>>;
  subtitle?: InputMaybe<Array<Scalars['String']['input']>>;
  title?: InputMaybe<Array<Scalars['String']['input']>>;
  webOnesignalResponse?: InputMaybe<Array<Scalars['String']['input']>>;
  webReceiverIds?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Notification_Users_Delete_Elem_Input = {
  appOnesignalResponse?: InputMaybe<Scalars['Int']['input']>;
  appReceiverIds?: InputMaybe<Scalars['Int']['input']>;
  content?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['Int']['input']>;
  receiverIds?: InputMaybe<Scalars['Int']['input']>;
  subtitle?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['Int']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['Int']['input']>;
  webReceiverIds?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Notification_Users_Delete_Key_Input = {
  appOnesignalResponse?: InputMaybe<Scalars['String']['input']>;
  appReceiverIds?: InputMaybe<Scalars['String']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  receiverIds?: InputMaybe<Scalars['String']['input']>;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['String']['input']>;
  webReceiverIds?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "notification_users" */
export type Notification_Users_Insert_Input = {
  appOnesignalId?: InputMaybe<Scalars['String']['input']>;
  appOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  appReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  content?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  exceptionType?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  isPush?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  notificationType?: InputMaybe<Scalars['String']['input']>;
  receiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceTo?: InputMaybe<Scalars['String']['input']>;
  sendTime?: InputMaybe<Scalars['timestamptz']['input']>;
  senderId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subtitle?: InputMaybe<Scalars['jsonb']['input']>;
  target?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['jsonb']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userReads?: InputMaybe<Notification_User_Reads_Arr_Rel_Insert_Input>;
  webOnesignalId?: InputMaybe<Scalars['String']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  webReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Notification_Users_Max_Fields = {
  __typename?: 'notification_users_max_fields';
  appOnesignalId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  exceptionType?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  notificationType?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['uuid']['output']>;
  referenceTo?: Maybe<Scalars['String']['output']>;
  sendTime?: Maybe<Scalars['timestamptz']['output']>;
  senderId?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  target?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  webOnesignalId?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Notification_Users_Min_Fields = {
  __typename?: 'notification_users_min_fields';
  appOnesignalId?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  exceptionType?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  notificationType?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['uuid']['output']>;
  referenceTo?: Maybe<Scalars['String']['output']>;
  sendTime?: Maybe<Scalars['timestamptz']['output']>;
  senderId?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  target?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  webOnesignalId?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "notification_users" */
export type Notification_Users_Mutation_Response = {
  __typename?: 'notification_users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Notification_Users>;
};

/** input type for inserting object relation for remote table "notification_users" */
export type Notification_Users_Obj_Rel_Insert_Input = {
  data: Notification_Users_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Notification_Users_On_Conflict>;
};

/** on_conflict condition type for table "notification_users" */
export type Notification_Users_On_Conflict = {
  constraint: Notification_Users_Constraint;
  update_columns?: Array<Notification_Users_Update_Column>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};

/** Ordering options when selecting data from "notification_users". */
export type Notification_Users_Order_By = {
  appOnesignalId?: InputMaybe<Order_By>;
  appOnesignalResponse?: InputMaybe<Order_By>;
  appReceiverIds?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  exceptionType?: InputMaybe<Order_By>;
  icon?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  image?: InputMaybe<Order_By>;
  isPush?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  notificationType?: InputMaybe<Order_By>;
  receiverIds?: InputMaybe<Order_By>;
  referenceId?: InputMaybe<Order_By>;
  referenceTo?: InputMaybe<Order_By>;
  sendTime?: InputMaybe<Order_By>;
  senderId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  subtitle?: InputMaybe<Order_By>;
  target?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  userReads_aggregate?: InputMaybe<Notification_User_Reads_Aggregate_Order_By>;
  webOnesignalId?: InputMaybe<Order_By>;
  webOnesignalResponse?: InputMaybe<Order_By>;
  webReceiverIds?: InputMaybe<Order_By>;
};

/** primary key columns input for table: notification_users */
export type Notification_Users_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Notification_Users_Prepend_Input = {
  appOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  appReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  content?: InputMaybe<Scalars['jsonb']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  receiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  subtitle?: InputMaybe<Scalars['jsonb']['input']>;
  title?: InputMaybe<Scalars['jsonb']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  webReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "notification_users" */
export type Notification_Users_Select_Column =
  /** column name */
  | 'appOnesignalId'
  /** column name */
  | 'appOnesignalResponse'
  /** column name */
  | 'appReceiverIds'
  /** column name */
  | 'content'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'exceptionType'
  /** column name */
  | 'icon'
  /** column name */
  | 'id'
  /** column name */
  | 'image'
  /** column name */
  | 'isPush'
  /** column name */
  | 'metadata'
  /** column name */
  | 'notificationType'
  /** column name */
  | 'receiverIds'
  /** column name */
  | 'referenceId'
  /** column name */
  | 'referenceTo'
  /** column name */
  | 'sendTime'
  /** column name */
  | 'senderId'
  /** column name */
  | 'status'
  /** column name */
  | 'subtitle'
  /** column name */
  | 'target'
  /** column name */
  | 'title'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'webOnesignalId'
  /** column name */
  | 'webOnesignalResponse'
  /** column name */
  | 'webReceiverIds';

/** input type for updating data in table "notification_users" */
export type Notification_Users_Set_Input = {
  appOnesignalId?: InputMaybe<Scalars['String']['input']>;
  appOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  appReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  content?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  exceptionType?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  isPush?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  notificationType?: InputMaybe<Scalars['String']['input']>;
  receiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceTo?: InputMaybe<Scalars['String']['input']>;
  sendTime?: InputMaybe<Scalars['timestamptz']['input']>;
  senderId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subtitle?: InputMaybe<Scalars['jsonb']['input']>;
  target?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['jsonb']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  webOnesignalId?: InputMaybe<Scalars['String']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  webReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Streaming cursor of the table "notification_users" */
export type Notification_Users_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Notification_Users_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Notification_Users_Stream_Cursor_Value_Input = {
  appOnesignalId?: InputMaybe<Scalars['String']['input']>;
  appOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  appReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  content?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  exceptionType?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  isPush?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  notificationType?: InputMaybe<Scalars['String']['input']>;
  receiverIds?: InputMaybe<Scalars['jsonb']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceTo?: InputMaybe<Scalars['String']['input']>;
  sendTime?: InputMaybe<Scalars['timestamptz']['input']>;
  senderId?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subtitle?: InputMaybe<Scalars['jsonb']['input']>;
  target?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['jsonb']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  webOnesignalId?: InputMaybe<Scalars['String']['input']>;
  webOnesignalResponse?: InputMaybe<Scalars['jsonb']['input']>;
  webReceiverIds?: InputMaybe<Scalars['jsonb']['input']>;
};

/** update columns of table "notification_users" */
export type Notification_Users_Update_Column =
  /** column name */
  | 'appOnesignalId'
  /** column name */
  | 'appOnesignalResponse'
  /** column name */
  | 'appReceiverIds'
  /** column name */
  | 'content'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'exceptionType'
  /** column name */
  | 'icon'
  /** column name */
  | 'id'
  /** column name */
  | 'image'
  /** column name */
  | 'isPush'
  /** column name */
  | 'metadata'
  /** column name */
  | 'notificationType'
  /** column name */
  | 'receiverIds'
  /** column name */
  | 'referenceId'
  /** column name */
  | 'referenceTo'
  /** column name */
  | 'sendTime'
  /** column name */
  | 'senderId'
  /** column name */
  | 'status'
  /** column name */
  | 'subtitle'
  /** column name */
  | 'target'
  /** column name */
  | 'title'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'webOnesignalId'
  /** column name */
  | 'webOnesignalResponse'
  /** column name */
  | 'webReceiverIds';

export type Notification_Users_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Notification_Users_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Notification_Users_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Notification_Users_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Notification_Users_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Notification_Users_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Notification_Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: Notification_Users_Bool_Exp;
};

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export type Numeric_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['numeric']['input']>;
  _gt?: InputMaybe<Scalars['numeric']['input']>;
  _gte?: InputMaybe<Scalars['numeric']['input']>;
  _in?: InputMaybe<Array<Scalars['numeric']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['numeric']['input']>;
  _lte?: InputMaybe<Scalars['numeric']['input']>;
  _neq?: InputMaybe<Scalars['numeric']['input']>;
  _nin?: InputMaybe<Array<Scalars['numeric']['input']>>;
};

/** column ordering options */
export type Order_By =
  /** in ascending order, nulls last */
  | 'asc'
  /** in ascending order, nulls first */
  | 'asc_nulls_first'
  /** in ascending order, nulls last */
  | 'asc_nulls_last'
  /** in descending order, nulls first */
  | 'desc'
  /** in descending order, nulls first */
  | 'desc_nulls_first'
  /** in descending order, nulls last */
  | 'desc_nulls_last';

/** columns and relationships of "orders" */
export type Orders = {
  __typename?: 'orders';
  address?: Maybe<Scalars['String']['output']>;
  awardUploading?: Maybe<Scalars['Boolean']['output']>;
  /** An array relationship */
  awards: Array<Awards>;
  /** An aggregate relationship */
  awards_aggregate: Awards_Aggregate;
  brandName?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdUser?: Maybe<System_Users>;
  customerName: Scalars['String']['output'];
  deliveryDate?: Maybe<Scalars['date']['output']>;
  designCode?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
  purchaserName?: Maybe<Scalars['String']['output']>;
  saleDate?: Maybe<Scalars['date']['output']>;
  sellerName?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  updatedUser?: Maybe<System_Users>;
  year: Scalars['String']['output'];
};


/** columns and relationships of "orders" */
export type OrdersAwardsArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


/** columns and relationships of "orders" */
export type OrdersAwards_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};

/** aggregated selection of "orders" */
export type Orders_Aggregate = {
  __typename?: 'orders_aggregate';
  aggregate?: Maybe<Orders_Aggregate_Fields>;
  nodes: Array<Orders>;
};

/** aggregate fields of "orders" */
export type Orders_Aggregate_Fields = {
  __typename?: 'orders_aggregate_fields';
  avg?: Maybe<Orders_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Orders_Max_Fields>;
  min?: Maybe<Orders_Min_Fields>;
  stddev?: Maybe<Orders_Stddev_Fields>;
  stddev_pop?: Maybe<Orders_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Orders_Stddev_Samp_Fields>;
  sum?: Maybe<Orders_Sum_Fields>;
  var_pop?: Maybe<Orders_Var_Pop_Fields>;
  var_samp?: Maybe<Orders_Var_Samp_Fields>;
  variance?: Maybe<Orders_Variance_Fields>;
};


/** aggregate fields of "orders" */
export type Orders_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Orders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Orders_Avg_Fields = {
  __typename?: 'orders_avg_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "orders". All fields are combined with a logical 'AND'. */
export type Orders_Bool_Exp = {
  _and?: InputMaybe<Array<Orders_Bool_Exp>>;
  _not?: InputMaybe<Orders_Bool_Exp>;
  _or?: InputMaybe<Array<Orders_Bool_Exp>>;
  address?: InputMaybe<String_Comparison_Exp>;
  awardUploading?: InputMaybe<Boolean_Comparison_Exp>;
  awards?: InputMaybe<Awards_Bool_Exp>;
  awards_aggregate?: InputMaybe<Awards_Aggregate_Bool_Exp>;
  brandName?: InputMaybe<String_Comparison_Exp>;
  code?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdUser?: InputMaybe<System_Users_Bool_Exp>;
  customerName?: InputMaybe<String_Comparison_Exp>;
  deliveryDate?: InputMaybe<Date_Comparison_Exp>;
  designCode?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  price?: InputMaybe<Numeric_Comparison_Exp>;
  purchaserName?: InputMaybe<String_Comparison_Exp>;
  saleDate?: InputMaybe<Date_Comparison_Exp>;
  sellerName?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  updatedUser?: InputMaybe<System_Users_Bool_Exp>;
  year?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "orders" */
export type Orders_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'orders_pkey';

/** input type for incrementing numeric columns in table "orders" */
export type Orders_Inc_Input = {
  price?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "orders" */
export type Orders_Insert_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  awardUploading?: InputMaybe<Scalars['Boolean']['input']>;
  awards?: InputMaybe<Awards_Arr_Rel_Insert_Input>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  customerName?: InputMaybe<Scalars['String']['input']>;
  deliveryDate?: InputMaybe<Scalars['date']['input']>;
  designCode?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  purchaserName?: InputMaybe<Scalars['String']['input']>;
  saleDate?: InputMaybe<Scalars['date']['input']>;
  sellerName?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  updatedUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  year?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Orders_Max_Fields = {
  __typename?: 'orders_max_fields';
  address?: Maybe<Scalars['String']['output']>;
  brandName?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  customerName?: Maybe<Scalars['String']['output']>;
  deliveryDate?: Maybe<Scalars['date']['output']>;
  designCode?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
  purchaserName?: Maybe<Scalars['String']['output']>;
  saleDate?: Maybe<Scalars['date']['output']>;
  sellerName?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  year?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Orders_Min_Fields = {
  __typename?: 'orders_min_fields';
  address?: Maybe<Scalars['String']['output']>;
  brandName?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  customerName?: Maybe<Scalars['String']['output']>;
  deliveryDate?: Maybe<Scalars['date']['output']>;
  designCode?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
  purchaserName?: Maybe<Scalars['String']['output']>;
  saleDate?: Maybe<Scalars['date']['output']>;
  sellerName?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  year?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "orders" */
export type Orders_Mutation_Response = {
  __typename?: 'orders_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Orders>;
};

/** input type for inserting object relation for remote table "orders" */
export type Orders_Obj_Rel_Insert_Input = {
  data: Orders_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Orders_On_Conflict>;
};

/** on_conflict condition type for table "orders" */
export type Orders_On_Conflict = {
  constraint: Orders_Constraint;
  update_columns?: Array<Orders_Update_Column>;
  where?: InputMaybe<Orders_Bool_Exp>;
};

/** Ordering options when selecting data from "orders". */
export type Orders_Order_By = {
  address?: InputMaybe<Order_By>;
  awardUploading?: InputMaybe<Order_By>;
  awards_aggregate?: InputMaybe<Awards_Aggregate_Order_By>;
  brandName?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdUser?: InputMaybe<System_Users_Order_By>;
  customerName?: InputMaybe<Order_By>;
  deliveryDate?: InputMaybe<Order_By>;
  designCode?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
  purchaserName?: InputMaybe<Order_By>;
  saleDate?: InputMaybe<Order_By>;
  sellerName?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  updatedUser?: InputMaybe<System_Users_Order_By>;
  year?: InputMaybe<Order_By>;
};

/** primary key columns input for table: orders */
export type Orders_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "orders" */
export type Orders_Select_Column =
  /** column name */
  | 'address'
  /** column name */
  | 'awardUploading'
  /** column name */
  | 'brandName'
  /** column name */
  | 'code'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'customerName'
  /** column name */
  | 'deliveryDate'
  /** column name */
  | 'designCode'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'price'
  /** column name */
  | 'purchaserName'
  /** column name */
  | 'saleDate'
  /** column name */
  | 'sellerName'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'year';

/** input type for updating data in table "orders" */
export type Orders_Set_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  awardUploading?: InputMaybe<Scalars['Boolean']['input']>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  customerName?: InputMaybe<Scalars['String']['input']>;
  deliveryDate?: InputMaybe<Scalars['date']['input']>;
  designCode?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  purchaserName?: InputMaybe<Scalars['String']['input']>;
  saleDate?: InputMaybe<Scalars['date']['input']>;
  sellerName?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  year?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Orders_Stddev_Fields = {
  __typename?: 'orders_stddev_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Orders_Stddev_Pop_Fields = {
  __typename?: 'orders_stddev_pop_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Orders_Stddev_Samp_Fields = {
  __typename?: 'orders_stddev_samp_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "orders" */
export type Orders_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Orders_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Orders_Stream_Cursor_Value_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  awardUploading?: InputMaybe<Scalars['Boolean']['input']>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  customerName?: InputMaybe<Scalars['String']['input']>;
  deliveryDate?: InputMaybe<Scalars['date']['input']>;
  designCode?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  purchaserName?: InputMaybe<Scalars['String']['input']>;
  saleDate?: InputMaybe<Scalars['date']['input']>;
  sellerName?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  year?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Orders_Sum_Fields = {
  __typename?: 'orders_sum_fields';
  price?: Maybe<Scalars['numeric']['output']>;
};

/** update columns of table "orders" */
export type Orders_Update_Column =
  /** column name */
  | 'address'
  /** column name */
  | 'awardUploading'
  /** column name */
  | 'brandName'
  /** column name */
  | 'code'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'customerName'
  /** column name */
  | 'deliveryDate'
  /** column name */
  | 'designCode'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'price'
  /** column name */
  | 'purchaserName'
  /** column name */
  | 'saleDate'
  /** column name */
  | 'sellerName'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'year';

export type Orders_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Orders_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Orders_Set_Input>;
  /** filter the rows which have to be updated */
  where: Orders_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Orders_Var_Pop_Fields = {
  __typename?: 'orders_var_pop_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Orders_Var_Samp_Fields = {
  __typename?: 'orders_var_samp_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Orders_Variance_Fields = {
  __typename?: 'orders_variance_fields';
  price?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "posts" */
export type Posts = {
  __typename?: 'posts';
  /** An object relationship */
  award: Awards;
  awardId: Scalars['uuid']['output'];
  caption?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  isViolated?: Maybe<Scalars['Boolean']['output']>;
  /** An array relationship */
  media: Array<Reference_Files>;
  /** An aggregate relationship */
  media_aggregate: Reference_Files_Aggregate;
  /** An object relationship */
  privacy: Privacy;
  privacyId: Scalars['String']['output'];
  requestModify?: Maybe<Scalars['Boolean']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};


/** columns and relationships of "posts" */
export type PostsMediaArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


/** columns and relationships of "posts" */
export type PostsMedia_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};

/** aggregated selection of "posts" */
export type Posts_Aggregate = {
  __typename?: 'posts_aggregate';
  aggregate?: Maybe<Posts_Aggregate_Fields>;
  nodes: Array<Posts>;
};

export type Posts_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Posts_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Posts_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Posts_Aggregate_Bool_Exp_Count>;
};

export type Posts_Aggregate_Bool_Exp_Bool_And = {
  arguments: Posts_Select_Column_Posts_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Posts_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Posts_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Posts_Select_Column_Posts_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Posts_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Posts_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Posts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Posts_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "posts" */
export type Posts_Aggregate_Fields = {
  __typename?: 'posts_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Posts_Max_Fields>;
  min?: Maybe<Posts_Min_Fields>;
};


/** aggregate fields of "posts" */
export type Posts_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Posts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "posts" */
export type Posts_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Posts_Max_Order_By>;
  min?: InputMaybe<Posts_Min_Order_By>;
};

/** input type for inserting array relation for remote table "posts" */
export type Posts_Arr_Rel_Insert_Input = {
  data: Array<Posts_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Posts_On_Conflict>;
};

/** Boolean expression to filter rows from the table "posts". All fields are combined with a logical 'AND'. */
export type Posts_Bool_Exp = {
  _and?: InputMaybe<Array<Posts_Bool_Exp>>;
  _not?: InputMaybe<Posts_Bool_Exp>;
  _or?: InputMaybe<Array<Posts_Bool_Exp>>;
  award?: InputMaybe<Awards_Bool_Exp>;
  awardId?: InputMaybe<Uuid_Comparison_Exp>;
  caption?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  isViolated?: InputMaybe<Boolean_Comparison_Exp>;
  media?: InputMaybe<Reference_Files_Bool_Exp>;
  media_aggregate?: InputMaybe<Reference_Files_Aggregate_Bool_Exp>;
  privacy?: InputMaybe<Privacy_Bool_Exp>;
  privacyId?: InputMaybe<String_Comparison_Exp>;
  requestModify?: InputMaybe<Boolean_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "posts" */
export type Posts_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'posts_pkey';

/** input type for inserting data into table "posts" */
export type Posts_Insert_Input = {
  award?: InputMaybe<Awards_Obj_Rel_Insert_Input>;
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  caption?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isViolated?: InputMaybe<Scalars['Boolean']['input']>;
  media?: InputMaybe<Reference_Files_Arr_Rel_Insert_Input>;
  privacy?: InputMaybe<Privacy_Obj_Rel_Insert_Input>;
  privacyId?: InputMaybe<Scalars['String']['input']>;
  requestModify?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Posts_Max_Fields = {
  __typename?: 'posts_max_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  caption?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  privacyId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "posts" */
export type Posts_Max_Order_By = {
  awardId?: InputMaybe<Order_By>;
  caption?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  privacyId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Posts_Min_Fields = {
  __typename?: 'posts_min_fields';
  awardId?: Maybe<Scalars['uuid']['output']>;
  caption?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  privacyId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "posts" */
export type Posts_Min_Order_By = {
  awardId?: InputMaybe<Order_By>;
  caption?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  privacyId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "posts" */
export type Posts_Mutation_Response = {
  __typename?: 'posts_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Posts>;
};

/** on_conflict condition type for table "posts" */
export type Posts_On_Conflict = {
  constraint: Posts_Constraint;
  update_columns?: Array<Posts_Update_Column>;
  where?: InputMaybe<Posts_Bool_Exp>;
};

/** Ordering options when selecting data from "posts". */
export type Posts_Order_By = {
  award?: InputMaybe<Awards_Order_By>;
  awardId?: InputMaybe<Order_By>;
  caption?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  isViolated?: InputMaybe<Order_By>;
  media_aggregate?: InputMaybe<Reference_Files_Aggregate_Order_By>;
  privacy?: InputMaybe<Privacy_Order_By>;
  privacyId?: InputMaybe<Order_By>;
  requestModify?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: posts */
export type Posts_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "posts" */
export type Posts_Select_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'caption'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'isViolated'
  /** column name */
  | 'privacyId'
  /** column name */
  | 'requestModify'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'userId';

/** select "posts_aggregate_bool_exp_bool_and_arguments_columns" columns of table "posts" */
export type Posts_Select_Column_Posts_Aggregate_Bool_Exp_Bool_And_Arguments_Columns =
  /** column name */
  | 'isViolated'
  /** column name */
  | 'requestModify';

/** select "posts_aggregate_bool_exp_bool_or_arguments_columns" columns of table "posts" */
export type Posts_Select_Column_Posts_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns =
  /** column name */
  | 'isViolated'
  /** column name */
  | 'requestModify';

/** input type for updating data in table "posts" */
export type Posts_Set_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  caption?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isViolated?: InputMaybe<Scalars['Boolean']['input']>;
  privacyId?: InputMaybe<Scalars['String']['input']>;
  requestModify?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "posts" */
export type Posts_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Posts_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Posts_Stream_Cursor_Value_Input = {
  awardId?: InputMaybe<Scalars['uuid']['input']>;
  caption?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  isViolated?: InputMaybe<Scalars['Boolean']['input']>;
  privacyId?: InputMaybe<Scalars['String']['input']>;
  requestModify?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "posts" */
export type Posts_Update_Column =
  /** column name */
  | 'awardId'
  /** column name */
  | 'caption'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'isViolated'
  /** column name */
  | 'privacyId'
  /** column name */
  | 'requestModify'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'userId';

export type Posts_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Posts_Set_Input>;
  /** filter the rows which have to be updated */
  where: Posts_Bool_Exp;
};

/** columns and relationships of "privacy" */
export type Privacy = {
  __typename?: 'privacy';
  id: Scalars['String']['output'];
  name: Scalars['jsonb']['output'];
};


/** columns and relationships of "privacy" */
export type PrivacyNameArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "privacy" */
export type Privacy_Aggregate = {
  __typename?: 'privacy_aggregate';
  aggregate?: Maybe<Privacy_Aggregate_Fields>;
  nodes: Array<Privacy>;
};

/** aggregate fields of "privacy" */
export type Privacy_Aggregate_Fields = {
  __typename?: 'privacy_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Privacy_Max_Fields>;
  min?: Maybe<Privacy_Min_Fields>;
};


/** aggregate fields of "privacy" */
export type Privacy_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Privacy_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Privacy_Append_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "privacy". All fields are combined with a logical 'AND'. */
export type Privacy_Bool_Exp = {
  _and?: InputMaybe<Array<Privacy_Bool_Exp>>;
  _not?: InputMaybe<Privacy_Bool_Exp>;
  _or?: InputMaybe<Array<Privacy_Bool_Exp>>;
  id?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "privacy" */
export type Privacy_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'privacy_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Privacy_Delete_At_Path_Input = {
  name?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Privacy_Delete_Elem_Input = {
  name?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Privacy_Delete_Key_Input = {
  name?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "privacy" */
export type Privacy_Insert_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Privacy_Max_Fields = {
  __typename?: 'privacy_max_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Privacy_Min_Fields = {
  __typename?: 'privacy_min_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "privacy" */
export type Privacy_Mutation_Response = {
  __typename?: 'privacy_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Privacy>;
};

/** input type for inserting object relation for remote table "privacy" */
export type Privacy_Obj_Rel_Insert_Input = {
  data: Privacy_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Privacy_On_Conflict>;
};

/** on_conflict condition type for table "privacy" */
export type Privacy_On_Conflict = {
  constraint: Privacy_Constraint;
  update_columns?: Array<Privacy_Update_Column>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};

/** Ordering options when selecting data from "privacy". */
export type Privacy_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** primary key columns input for table: privacy */
export type Privacy_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Privacy_Prepend_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "privacy" */
export type Privacy_Select_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

/** input type for updating data in table "privacy" */
export type Privacy_Set_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Streaming cursor of the table "privacy" */
export type Privacy_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Privacy_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Privacy_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** update columns of table "privacy" */
export type Privacy_Update_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

export type Privacy_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Privacy_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Privacy_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Privacy_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Privacy_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Privacy_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Privacy_Set_Input>;
  /** filter the rows which have to be updated */
  where: Privacy_Bool_Exp;
};

export type Query_Root = {
  __typename?: 'query_root';
  /** fetch data from the table: "auth_method" */
  auth_method: Array<Auth_Method>;
  /** fetch aggregated fields from the table: "auth_method" */
  auth_method_aggregate: Auth_Method_Aggregate;
  /** fetch data from the table: "auth_method" using primary key columns */
  auth_method_by_pk?: Maybe<Auth_Method>;
  /** fetch data from the table: "award_receiver_tags" */
  award_receiver_tags: Array<Award_Receiver_Tags>;
  /** fetch aggregated fields from the table: "award_receiver_tags" */
  award_receiver_tags_aggregate: Award_Receiver_Tags_Aggregate;
  /** fetch data from the table: "award_receiver_tags" using primary key columns */
  award_receiver_tags_by_pk?: Maybe<Award_Receiver_Tags>;
  /** fetch data from the table: "award_receivers" */
  award_receivers: Array<Award_Receivers>;
  /** fetch aggregated fields from the table: "award_receivers" */
  award_receivers_aggregate: Award_Receivers_Aggregate;
  /** fetch data from the table: "award_receivers" using primary key columns */
  award_receivers_by_pk?: Maybe<Award_Receivers>;
  /** fetch data from the table: "award_request_logs" */
  award_request_logs: Array<Award_Request_Logs>;
  /** fetch aggregated fields from the table: "award_request_logs" */
  award_request_logs_aggregate: Award_Request_Logs_Aggregate;
  /** fetch data from the table: "award_request_logs" using primary key columns */
  award_request_logs_by_pk?: Maybe<Award_Request_Logs>;
  /** fetch data from the table: "award_tags" */
  award_tags: Array<Award_Tags>;
  /** fetch aggregated fields from the table: "award_tags" */
  award_tags_aggregate: Award_Tags_Aggregate;
  /** fetch data from the table: "award_tags" using primary key columns */
  award_tags_by_pk?: Maybe<Award_Tags>;
  /** An array relationship */
  awards: Array<Awards>;
  /** An aggregate relationship */
  awards_aggregate: Awards_Aggregate;
  /** fetch data from the table: "awards" using primary key columns */
  awards_by_pk?: Maybe<Awards>;
  /** fetch data from the table: "claim_status" */
  claim_status: Array<Claim_Status>;
  /** fetch aggregated fields from the table: "claim_status" */
  claim_status_aggregate: Claim_Status_Aggregate;
  /** fetch data from the table: "claim_status" using primary key columns */
  claim_status_by_pk?: Maybe<Claim_Status>;
  /** fetch data from the table: "configurations" */
  configurations: Array<Configurations>;
  /** fetch aggregated fields from the table: "configurations" */
  configurations_aggregate: Configurations_Aggregate;
  /** fetch data from the table: "configurations" using primary key columns */
  configurations_by_pk?: Maybe<Configurations>;
  getAwardFromSlug?: Maybe<GetAwardFromSlugResponse>;
  getNewsFeed?: Maybe<Array<Maybe<PostResponse>>>;
  /** fetch data from the table: "notification_user_reads" */
  notification_user_reads: Array<Notification_User_Reads>;
  /** fetch aggregated fields from the table: "notification_user_reads" */
  notification_user_reads_aggregate: Notification_User_Reads_Aggregate;
  /** fetch data from the table: "notification_user_reads" using primary key columns */
  notification_user_reads_by_pk?: Maybe<Notification_User_Reads>;
  /** fetch data from the table: "notification_users" */
  notification_users: Array<Notification_Users>;
  /** fetch aggregated fields from the table: "notification_users" */
  notification_users_aggregate: Notification_Users_Aggregate;
  /** fetch data from the table: "notification_users" using primary key columns */
  notification_users_by_pk?: Maybe<Notification_Users>;
  /** fetch data from the table: "orders" */
  orders: Array<Orders>;
  /** fetch aggregated fields from the table: "orders" */
  orders_aggregate: Orders_Aggregate;
  /** fetch data from the table: "orders" using primary key columns */
  orders_by_pk?: Maybe<Orders>;
  /** An array relationship */
  posts: Array<Posts>;
  /** An aggregate relationship */
  posts_aggregate: Posts_Aggregate;
  /** fetch data from the table: "posts" using primary key columns */
  posts_by_pk?: Maybe<Posts>;
  /** fetch data from the table: "privacy" */
  privacy: Array<Privacy>;
  /** fetch aggregated fields from the table: "privacy" */
  privacy_aggregate: Privacy_Aggregate;
  /** fetch data from the table: "privacy" using primary key columns */
  privacy_by_pk?: Maybe<Privacy>;
  /** fetch data from the table: "reference_files" */
  reference_files: Array<Reference_Files>;
  /** fetch aggregated fields from the table: "reference_files" */
  reference_files_aggregate: Reference_Files_Aggregate;
  /** fetch data from the table: "reference_files" using primary key columns */
  reference_files_by_pk?: Maybe<Reference_Files>;
  /** fetch data from the table: "request_status" */
  request_status: Array<Request_Status>;
  /** fetch aggregated fields from the table: "request_status" */
  request_status_aggregate: Request_Status_Aggregate;
  /** fetch data from the table: "request_status" using primary key columns */
  request_status_by_pk?: Maybe<Request_Status>;
  /** fetch data from the table: "system_roles" */
  system_roles: Array<System_Roles>;
  /** fetch aggregated fields from the table: "system_roles" */
  system_roles_aggregate: System_Roles_Aggregate;
  /** fetch data from the table: "system_roles" using primary key columns */
  system_roles_by_pk?: Maybe<System_Roles>;
  /** fetch data from the table: "system_user_profile" */
  system_user_profile: Array<System_User_Profile>;
  /** fetch aggregated fields from the table: "system_user_profile" */
  system_user_profile_aggregate: System_User_Profile_Aggregate;
  /** fetch data from the table: "system_users" */
  system_users: Array<System_Users>;
  /** fetch aggregated fields from the table: "system_users" */
  system_users_aggregate: System_Users_Aggregate;
  /** fetch data from the table: "system_users" using primary key columns */
  system_users_by_pk?: Maybe<System_Users>;
  /** fetch data from the table: "tags" */
  tags: Array<Tags>;
  /** fetch aggregated fields from the table: "tags" */
  tags_aggregate: Tags_Aggregate;
  /** fetch data from the table: "tags" using primary key columns */
  tags_by_pk?: Maybe<Tags>;
  /** fetch data from the table: "token_usage_logs" */
  token_usage_logs: Array<Token_Usage_Logs>;
  /** fetch aggregated fields from the table: "token_usage_logs" */
  token_usage_logs_aggregate: Token_Usage_Logs_Aggregate;
  /** fetch data from the table: "token_usage_logs" using primary key columns */
  token_usage_logs_by_pk?: Maybe<Token_Usage_Logs>;
  /** fetch data from the table: "user_activities" */
  user_activities: Array<User_Activities>;
  /** fetch aggregated fields from the table: "user_activities" */
  user_activities_aggregate: User_Activities_Aggregate;
  /** fetch data from the table: "user_activities" using primary key columns */
  user_activities_by_pk?: Maybe<User_Activities>;
  /** fetch data from the table: "user_activity_types" */
  user_activity_types: Array<User_Activity_Types>;
  /** fetch aggregated fields from the table: "user_activity_types" */
  user_activity_types_aggregate: User_Activity_Types_Aggregate;
  /** fetch data from the table: "user_activity_types" using primary key columns */
  user_activity_types_by_pk?: Maybe<User_Activity_Types>;
  /** fetch data from the table: "user_profile" */
  user_profile: Array<User_Profile>;
  /** fetch aggregated fields from the table: "user_profile" */
  user_profile_aggregate: User_Profile_Aggregate;
  /** fetch data from the table: "users" */
  users: Array<Users>;
  /** fetch aggregated fields from the table: "users" */
  users_aggregate: Users_Aggregate;
  /** fetch data from the table: "users" using primary key columns */
  users_by_pk?: Maybe<Users>;
};


export type Query_RootAuth_MethodArgs = {
  distinct_on?: InputMaybe<Array<Auth_Method_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Method_Order_By>>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};


export type Query_RootAuth_Method_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Auth_Method_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Method_Order_By>>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};


export type Query_RootAuth_Method_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootAward_Receiver_TagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


export type Query_RootAward_Receiver_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


export type Query_RootAward_Receiver_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAward_ReceiversArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


export type Query_RootAward_Receivers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


export type Query_RootAward_Receivers_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAward_Request_LogsArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


export type Query_RootAward_Request_Logs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


export type Query_RootAward_Request_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAward_TagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


export type Query_RootAward_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


export type Query_RootAward_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAwardsArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


export type Query_RootAwards_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


export type Query_RootAwards_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootClaim_StatusArgs = {
  distinct_on?: InputMaybe<Array<Claim_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Claim_Status_Order_By>>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};


export type Query_RootClaim_Status_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Claim_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Claim_Status_Order_By>>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};


export type Query_RootClaim_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootConfigurationsArgs = {
  distinct_on?: InputMaybe<Array<Configurations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Configurations_Order_By>>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};


export type Query_RootConfigurations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Configurations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Configurations_Order_By>>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};


export type Query_RootConfigurations_By_PkArgs = {
  key: Scalars['String']['input'];
};


export type Query_RootGetAwardFromSlugArgs = {
  form: GetAwardFromSlugInput;
};


export type Query_RootGetNewsFeedArgs = {
  form: FilterNewFeed;
};


export type Query_RootNotification_User_ReadsArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


export type Query_RootNotification_User_Reads_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


export type Query_RootNotification_User_Reads_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootNotification_UsersArgs = {
  distinct_on?: InputMaybe<Array<Notification_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_Users_Order_By>>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};


export type Query_RootNotification_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notification_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_Users_Order_By>>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};


export type Query_RootNotification_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootOrdersArgs = {
  distinct_on?: InputMaybe<Array<Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Orders_Order_By>>;
  where?: InputMaybe<Orders_Bool_Exp>;
};


export type Query_RootOrders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Orders_Order_By>>;
  where?: InputMaybe<Orders_Bool_Exp>;
};


export type Query_RootOrders_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootPostsArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


export type Query_RootPosts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


export type Query_RootPosts_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootPrivacyArgs = {
  distinct_on?: InputMaybe<Array<Privacy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Privacy_Order_By>>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};


export type Query_RootPrivacy_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Privacy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Privacy_Order_By>>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};


export type Query_RootPrivacy_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootReference_FilesArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


export type Query_RootReference_Files_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


export type Query_RootReference_Files_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootRequest_StatusArgs = {
  distinct_on?: InputMaybe<Array<Request_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Request_Status_Order_By>>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};


export type Query_RootRequest_Status_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Request_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Request_Status_Order_By>>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};


export type Query_RootRequest_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootSystem_RolesArgs = {
  distinct_on?: InputMaybe<Array<System_Roles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Roles_Order_By>>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};


export type Query_RootSystem_Roles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_Roles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Roles_Order_By>>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};


export type Query_RootSystem_Roles_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootSystem_User_ProfileArgs = {
  distinct_on?: InputMaybe<Array<System_User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_User_Profile_Order_By>>;
  where?: InputMaybe<System_User_Profile_Bool_Exp>;
};


export type Query_RootSystem_User_Profile_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_User_Profile_Order_By>>;
  where?: InputMaybe<System_User_Profile_Bool_Exp>;
};


export type Query_RootSystem_UsersArgs = {
  distinct_on?: InputMaybe<Array<System_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Users_Order_By>>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};


export type Query_RootSystem_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Users_Order_By>>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};


export type Query_RootSystem_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootTagsArgs = {
  distinct_on?: InputMaybe<Array<Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tags_Order_By>>;
  where?: InputMaybe<Tags_Bool_Exp>;
};


export type Query_RootTags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tags_Order_By>>;
  where?: InputMaybe<Tags_Bool_Exp>;
};


export type Query_RootTags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootToken_Usage_LogsArgs = {
  distinct_on?: InputMaybe<Array<Token_Usage_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Token_Usage_Logs_Order_By>>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};


export type Query_RootToken_Usage_Logs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Token_Usage_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Token_Usage_Logs_Order_By>>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};


export type Query_RootToken_Usage_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootUser_ActivitiesArgs = {
  distinct_on?: InputMaybe<Array<User_Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activities_Order_By>>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};


export type Query_RootUser_Activities_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activities_Order_By>>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};


export type Query_RootUser_Activities_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootUser_Activity_TypesArgs = {
  distinct_on?: InputMaybe<Array<User_Activity_Types_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activity_Types_Order_By>>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};


export type Query_RootUser_Activity_Types_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Activity_Types_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activity_Types_Order_By>>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};


export type Query_RootUser_Activity_Types_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Query_RootUser_ProfileArgs = {
  distinct_on?: InputMaybe<Array<User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Profile_Order_By>>;
  where?: InputMaybe<User_Profile_Bool_Exp>;
};


export type Query_RootUser_Profile_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Profile_Order_By>>;
  where?: InputMaybe<User_Profile_Bool_Exp>;
};


export type Query_RootUsersArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Query_RootUsers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Query_RootUsers_By_PkArgs = {
  id: Scalars['uuid']['input'];
};

/** columns and relationships of "reference_files" */
export type Reference_Files = {
  __typename?: 'reference_files';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  height?: Maybe<Scalars['numeric']['output']>;
  id: Scalars['uuid']['output'];
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  referenceId: Scalars['uuid']['output'];
  referenceType?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['numeric']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  width?: Maybe<Scalars['numeric']['output']>;
};

/** aggregated selection of "reference_files" */
export type Reference_Files_Aggregate = {
  __typename?: 'reference_files_aggregate';
  aggregate?: Maybe<Reference_Files_Aggregate_Fields>;
  nodes: Array<Reference_Files>;
};

export type Reference_Files_Aggregate_Bool_Exp = {
  count?: InputMaybe<Reference_Files_Aggregate_Bool_Exp_Count>;
};

export type Reference_Files_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Reference_Files_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Reference_Files_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "reference_files" */
export type Reference_Files_Aggregate_Fields = {
  __typename?: 'reference_files_aggregate_fields';
  avg?: Maybe<Reference_Files_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Reference_Files_Max_Fields>;
  min?: Maybe<Reference_Files_Min_Fields>;
  stddev?: Maybe<Reference_Files_Stddev_Fields>;
  stddev_pop?: Maybe<Reference_Files_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Reference_Files_Stddev_Samp_Fields>;
  sum?: Maybe<Reference_Files_Sum_Fields>;
  var_pop?: Maybe<Reference_Files_Var_Pop_Fields>;
  var_samp?: Maybe<Reference_Files_Var_Samp_Fields>;
  variance?: Maybe<Reference_Files_Variance_Fields>;
};


/** aggregate fields of "reference_files" */
export type Reference_Files_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Reference_Files_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "reference_files" */
export type Reference_Files_Aggregate_Order_By = {
  avg?: InputMaybe<Reference_Files_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Reference_Files_Max_Order_By>;
  min?: InputMaybe<Reference_Files_Min_Order_By>;
  stddev?: InputMaybe<Reference_Files_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Reference_Files_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Reference_Files_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Reference_Files_Sum_Order_By>;
  var_pop?: InputMaybe<Reference_Files_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Reference_Files_Var_Samp_Order_By>;
  variance?: InputMaybe<Reference_Files_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "reference_files" */
export type Reference_Files_Arr_Rel_Insert_Input = {
  data: Array<Reference_Files_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Reference_Files_On_Conflict>;
};

/** aggregate avg on columns */
export type Reference_Files_Avg_Fields = {
  __typename?: 'reference_files_avg_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "reference_files" */
export type Reference_Files_Avg_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "reference_files". All fields are combined with a logical 'AND'. */
export type Reference_Files_Bool_Exp = {
  _and?: InputMaybe<Array<Reference_Files_Bool_Exp>>;
  _not?: InputMaybe<Reference_Files_Bool_Exp>;
  _or?: InputMaybe<Array<Reference_Files_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  height?: InputMaybe<Numeric_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  mimeType?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  referenceId?: InputMaybe<Uuid_Comparison_Exp>;
  referenceType?: InputMaybe<String_Comparison_Exp>;
  size?: InputMaybe<Numeric_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  width?: InputMaybe<Numeric_Comparison_Exp>;
};

/** unique or primary key constraints on table "reference_files" */
export type Reference_Files_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'reference_file_pkey';

/** input type for incrementing numeric columns in table "reference_files" */
export type Reference_Files_Inc_Input = {
  height?: InputMaybe<Scalars['numeric']['input']>;
  size?: InputMaybe<Scalars['numeric']['input']>;
  width?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "reference_files" */
export type Reference_Files_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  height?: InputMaybe<Scalars['numeric']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['numeric']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  width?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate max on columns */
export type Reference_Files_Max_Fields = {
  __typename?: 'reference_files_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  height?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['uuid']['output']>;
  referenceType?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['numeric']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  width?: Maybe<Scalars['numeric']['output']>;
};

/** order by max() on columns of table "reference_files" */
export type Reference_Files_Max_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  referenceId?: InputMaybe<Order_By>;
  referenceType?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Reference_Files_Min_Fields = {
  __typename?: 'reference_files_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  height?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['uuid']['output']>;
  referenceType?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['numeric']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  width?: Maybe<Scalars['numeric']['output']>;
};

/** order by min() on columns of table "reference_files" */
export type Reference_Files_Min_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  referenceId?: InputMaybe<Order_By>;
  referenceType?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "reference_files" */
export type Reference_Files_Mutation_Response = {
  __typename?: 'reference_files_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Reference_Files>;
};

/** on_conflict condition type for table "reference_files" */
export type Reference_Files_On_Conflict = {
  constraint: Reference_Files_Constraint;
  update_columns?: Array<Reference_Files_Update_Column>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};

/** Ordering options when selecting data from "reference_files". */
export type Reference_Files_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  mimeType?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  referenceId?: InputMaybe<Order_By>;
  referenceType?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** primary key columns input for table: reference_files */
export type Reference_Files_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "reference_files" */
export type Reference_Files_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'height'
  /** column name */
  | 'id'
  /** column name */
  | 'mimeType'
  /** column name */
  | 'name'
  /** column name */
  | 'referenceId'
  /** column name */
  | 'referenceType'
  /** column name */
  | 'size'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'url'
  /** column name */
  | 'width';

/** input type for updating data in table "reference_files" */
export type Reference_Files_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  height?: InputMaybe<Scalars['numeric']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['numeric']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  width?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate stddev on columns */
export type Reference_Files_Stddev_Fields = {
  __typename?: 'reference_files_stddev_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "reference_files" */
export type Reference_Files_Stddev_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Reference_Files_Stddev_Pop_Fields = {
  __typename?: 'reference_files_stddev_pop_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "reference_files" */
export type Reference_Files_Stddev_Pop_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Reference_Files_Stddev_Samp_Fields = {
  __typename?: 'reference_files_stddev_samp_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "reference_files" */
export type Reference_Files_Stddev_Samp_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "reference_files" */
export type Reference_Files_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Reference_Files_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Reference_Files_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  height?: InputMaybe<Scalars['numeric']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  referenceId?: InputMaybe<Scalars['uuid']['input']>;
  referenceType?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['numeric']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  width?: InputMaybe<Scalars['numeric']['input']>;
};

/** aggregate sum on columns */
export type Reference_Files_Sum_Fields = {
  __typename?: 'reference_files_sum_fields';
  height?: Maybe<Scalars['numeric']['output']>;
  size?: Maybe<Scalars['numeric']['output']>;
  width?: Maybe<Scalars['numeric']['output']>;
};

/** order by sum() on columns of table "reference_files" */
export type Reference_Files_Sum_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** update columns of table "reference_files" */
export type Reference_Files_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'height'
  /** column name */
  | 'id'
  /** column name */
  | 'mimeType'
  /** column name */
  | 'name'
  /** column name */
  | 'referenceId'
  /** column name */
  | 'referenceType'
  /** column name */
  | 'size'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'url'
  /** column name */
  | 'width';

export type Reference_Files_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Reference_Files_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Reference_Files_Set_Input>;
  /** filter the rows which have to be updated */
  where: Reference_Files_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Reference_Files_Var_Pop_Fields = {
  __typename?: 'reference_files_var_pop_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "reference_files" */
export type Reference_Files_Var_Pop_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Reference_Files_Var_Samp_Fields = {
  __typename?: 'reference_files_var_samp_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "reference_files" */
export type Reference_Files_Var_Samp_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Reference_Files_Variance_Fields = {
  __typename?: 'reference_files_variance_fields';
  height?: Maybe<Scalars['Float']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "reference_files" */
export type Reference_Files_Variance_Order_By = {
  height?: InputMaybe<Order_By>;
  size?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** columns and relationships of "request_status" */
export type Request_Status = {
  __typename?: 'request_status';
  id: Scalars['String']['output'];
  name: Scalars['jsonb']['output'];
};


/** columns and relationships of "request_status" */
export type Request_StatusNameArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "request_status" */
export type Request_Status_Aggregate = {
  __typename?: 'request_status_aggregate';
  aggregate?: Maybe<Request_Status_Aggregate_Fields>;
  nodes: Array<Request_Status>;
};

/** aggregate fields of "request_status" */
export type Request_Status_Aggregate_Fields = {
  __typename?: 'request_status_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Request_Status_Max_Fields>;
  min?: Maybe<Request_Status_Min_Fields>;
};


/** aggregate fields of "request_status" */
export type Request_Status_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Request_Status_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Request_Status_Append_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "request_status". All fields are combined with a logical 'AND'. */
export type Request_Status_Bool_Exp = {
  _and?: InputMaybe<Array<Request_Status_Bool_Exp>>;
  _not?: InputMaybe<Request_Status_Bool_Exp>;
  _or?: InputMaybe<Array<Request_Status_Bool_Exp>>;
  id?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** unique or primary key constraints on table "request_status" */
export type Request_Status_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'request_status_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Request_Status_Delete_At_Path_Input = {
  name?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Request_Status_Delete_Elem_Input = {
  name?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Request_Status_Delete_Key_Input = {
  name?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "request_status" */
export type Request_Status_Insert_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Request_Status_Max_Fields = {
  __typename?: 'request_status_max_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Request_Status_Min_Fields = {
  __typename?: 'request_status_min_fields';
  id?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "request_status" */
export type Request_Status_Mutation_Response = {
  __typename?: 'request_status_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Request_Status>;
};

/** input type for inserting object relation for remote table "request_status" */
export type Request_Status_Obj_Rel_Insert_Input = {
  data: Request_Status_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Request_Status_On_Conflict>;
};

/** on_conflict condition type for table "request_status" */
export type Request_Status_On_Conflict = {
  constraint: Request_Status_Constraint;
  update_columns?: Array<Request_Status_Update_Column>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};

/** Ordering options when selecting data from "request_status". */
export type Request_Status_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** primary key columns input for table: request_status */
export type Request_Status_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Request_Status_Prepend_Input = {
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "request_status" */
export type Request_Status_Select_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

/** input type for updating data in table "request_status" */
export type Request_Status_Set_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Streaming cursor of the table "request_status" */
export type Request_Status_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Request_Status_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Request_Status_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['jsonb']['input']>;
};

/** update columns of table "request_status" */
export type Request_Status_Update_Column =
  /** column name */
  | 'id'
  /** column name */
  | 'name';

export type Request_Status_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Request_Status_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Request_Status_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Request_Status_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Request_Status_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Request_Status_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Request_Status_Set_Input>;
  /** filter the rows which have to be updated */
  where: Request_Status_Bool_Exp;
};

export type Subscription_Root = {
  __typename?: 'subscription_root';
  /** fetch data from the table: "auth_method" */
  auth_method: Array<Auth_Method>;
  /** fetch aggregated fields from the table: "auth_method" */
  auth_method_aggregate: Auth_Method_Aggregate;
  /** fetch data from the table: "auth_method" using primary key columns */
  auth_method_by_pk?: Maybe<Auth_Method>;
  /** fetch data from the table in a streaming manner: "auth_method" */
  auth_method_stream: Array<Auth_Method>;
  /** fetch data from the table: "award_receiver_tags" */
  award_receiver_tags: Array<Award_Receiver_Tags>;
  /** fetch aggregated fields from the table: "award_receiver_tags" */
  award_receiver_tags_aggregate: Award_Receiver_Tags_Aggregate;
  /** fetch data from the table: "award_receiver_tags" using primary key columns */
  award_receiver_tags_by_pk?: Maybe<Award_Receiver_Tags>;
  /** fetch data from the table in a streaming manner: "award_receiver_tags" */
  award_receiver_tags_stream: Array<Award_Receiver_Tags>;
  /** fetch data from the table: "award_receivers" */
  award_receivers: Array<Award_Receivers>;
  /** fetch aggregated fields from the table: "award_receivers" */
  award_receivers_aggregate: Award_Receivers_Aggregate;
  /** fetch data from the table: "award_receivers" using primary key columns */
  award_receivers_by_pk?: Maybe<Award_Receivers>;
  /** fetch data from the table in a streaming manner: "award_receivers" */
  award_receivers_stream: Array<Award_Receivers>;
  /** fetch data from the table: "award_request_logs" */
  award_request_logs: Array<Award_Request_Logs>;
  /** fetch aggregated fields from the table: "award_request_logs" */
  award_request_logs_aggregate: Award_Request_Logs_Aggregate;
  /** fetch data from the table: "award_request_logs" using primary key columns */
  award_request_logs_by_pk?: Maybe<Award_Request_Logs>;
  /** fetch data from the table in a streaming manner: "award_request_logs" */
  award_request_logs_stream: Array<Award_Request_Logs>;
  /** fetch data from the table: "award_tags" */
  award_tags: Array<Award_Tags>;
  /** fetch aggregated fields from the table: "award_tags" */
  award_tags_aggregate: Award_Tags_Aggregate;
  /** fetch data from the table: "award_tags" using primary key columns */
  award_tags_by_pk?: Maybe<Award_Tags>;
  /** fetch data from the table in a streaming manner: "award_tags" */
  award_tags_stream: Array<Award_Tags>;
  /** An array relationship */
  awards: Array<Awards>;
  /** An aggregate relationship */
  awards_aggregate: Awards_Aggregate;
  /** fetch data from the table: "awards" using primary key columns */
  awards_by_pk?: Maybe<Awards>;
  /** fetch data from the table in a streaming manner: "awards" */
  awards_stream: Array<Awards>;
  /** fetch data from the table: "claim_status" */
  claim_status: Array<Claim_Status>;
  /** fetch aggregated fields from the table: "claim_status" */
  claim_status_aggregate: Claim_Status_Aggregate;
  /** fetch data from the table: "claim_status" using primary key columns */
  claim_status_by_pk?: Maybe<Claim_Status>;
  /** fetch data from the table in a streaming manner: "claim_status" */
  claim_status_stream: Array<Claim_Status>;
  /** fetch data from the table: "configurations" */
  configurations: Array<Configurations>;
  /** fetch aggregated fields from the table: "configurations" */
  configurations_aggregate: Configurations_Aggregate;
  /** fetch data from the table: "configurations" using primary key columns */
  configurations_by_pk?: Maybe<Configurations>;
  /** fetch data from the table in a streaming manner: "configurations" */
  configurations_stream: Array<Configurations>;
  /** fetch data from the table: "notification_user_reads" */
  notification_user_reads: Array<Notification_User_Reads>;
  /** fetch aggregated fields from the table: "notification_user_reads" */
  notification_user_reads_aggregate: Notification_User_Reads_Aggregate;
  /** fetch data from the table: "notification_user_reads" using primary key columns */
  notification_user_reads_by_pk?: Maybe<Notification_User_Reads>;
  /** fetch data from the table in a streaming manner: "notification_user_reads" */
  notification_user_reads_stream: Array<Notification_User_Reads>;
  /** fetch data from the table: "notification_users" */
  notification_users: Array<Notification_Users>;
  /** fetch aggregated fields from the table: "notification_users" */
  notification_users_aggregate: Notification_Users_Aggregate;
  /** fetch data from the table: "notification_users" using primary key columns */
  notification_users_by_pk?: Maybe<Notification_Users>;
  /** fetch data from the table in a streaming manner: "notification_users" */
  notification_users_stream: Array<Notification_Users>;
  /** fetch data from the table: "orders" */
  orders: Array<Orders>;
  /** fetch aggregated fields from the table: "orders" */
  orders_aggregate: Orders_Aggregate;
  /** fetch data from the table: "orders" using primary key columns */
  orders_by_pk?: Maybe<Orders>;
  /** fetch data from the table in a streaming manner: "orders" */
  orders_stream: Array<Orders>;
  /** An array relationship */
  posts: Array<Posts>;
  /** An aggregate relationship */
  posts_aggregate: Posts_Aggregate;
  /** fetch data from the table: "posts" using primary key columns */
  posts_by_pk?: Maybe<Posts>;
  /** fetch data from the table in a streaming manner: "posts" */
  posts_stream: Array<Posts>;
  /** fetch data from the table: "privacy" */
  privacy: Array<Privacy>;
  /** fetch aggregated fields from the table: "privacy" */
  privacy_aggregate: Privacy_Aggregate;
  /** fetch data from the table: "privacy" using primary key columns */
  privacy_by_pk?: Maybe<Privacy>;
  /** fetch data from the table in a streaming manner: "privacy" */
  privacy_stream: Array<Privacy>;
  /** fetch data from the table: "reference_files" */
  reference_files: Array<Reference_Files>;
  /** fetch aggregated fields from the table: "reference_files" */
  reference_files_aggregate: Reference_Files_Aggregate;
  /** fetch data from the table: "reference_files" using primary key columns */
  reference_files_by_pk?: Maybe<Reference_Files>;
  /** fetch data from the table in a streaming manner: "reference_files" */
  reference_files_stream: Array<Reference_Files>;
  /** fetch data from the table: "request_status" */
  request_status: Array<Request_Status>;
  /** fetch aggregated fields from the table: "request_status" */
  request_status_aggregate: Request_Status_Aggregate;
  /** fetch data from the table: "request_status" using primary key columns */
  request_status_by_pk?: Maybe<Request_Status>;
  /** fetch data from the table in a streaming manner: "request_status" */
  request_status_stream: Array<Request_Status>;
  /** fetch data from the table: "system_roles" */
  system_roles: Array<System_Roles>;
  /** fetch aggregated fields from the table: "system_roles" */
  system_roles_aggregate: System_Roles_Aggregate;
  /** fetch data from the table: "system_roles" using primary key columns */
  system_roles_by_pk?: Maybe<System_Roles>;
  /** fetch data from the table in a streaming manner: "system_roles" */
  system_roles_stream: Array<System_Roles>;
  /** fetch data from the table: "system_user_profile" */
  system_user_profile: Array<System_User_Profile>;
  /** fetch aggregated fields from the table: "system_user_profile" */
  system_user_profile_aggregate: System_User_Profile_Aggregate;
  /** fetch data from the table in a streaming manner: "system_user_profile" */
  system_user_profile_stream: Array<System_User_Profile>;
  /** fetch data from the table: "system_users" */
  system_users: Array<System_Users>;
  /** fetch aggregated fields from the table: "system_users" */
  system_users_aggregate: System_Users_Aggregate;
  /** fetch data from the table: "system_users" using primary key columns */
  system_users_by_pk?: Maybe<System_Users>;
  /** fetch data from the table in a streaming manner: "system_users" */
  system_users_stream: Array<System_Users>;
  /** fetch data from the table: "tags" */
  tags: Array<Tags>;
  /** fetch aggregated fields from the table: "tags" */
  tags_aggregate: Tags_Aggregate;
  /** fetch data from the table: "tags" using primary key columns */
  tags_by_pk?: Maybe<Tags>;
  /** fetch data from the table in a streaming manner: "tags" */
  tags_stream: Array<Tags>;
  /** fetch data from the table: "token_usage_logs" */
  token_usage_logs: Array<Token_Usage_Logs>;
  /** fetch aggregated fields from the table: "token_usage_logs" */
  token_usage_logs_aggregate: Token_Usage_Logs_Aggregate;
  /** fetch data from the table: "token_usage_logs" using primary key columns */
  token_usage_logs_by_pk?: Maybe<Token_Usage_Logs>;
  /** fetch data from the table in a streaming manner: "token_usage_logs" */
  token_usage_logs_stream: Array<Token_Usage_Logs>;
  /** fetch data from the table: "user_activities" */
  user_activities: Array<User_Activities>;
  /** fetch aggregated fields from the table: "user_activities" */
  user_activities_aggregate: User_Activities_Aggregate;
  /** fetch data from the table: "user_activities" using primary key columns */
  user_activities_by_pk?: Maybe<User_Activities>;
  /** fetch data from the table in a streaming manner: "user_activities" */
  user_activities_stream: Array<User_Activities>;
  /** fetch data from the table: "user_activity_types" */
  user_activity_types: Array<User_Activity_Types>;
  /** fetch aggregated fields from the table: "user_activity_types" */
  user_activity_types_aggregate: User_Activity_Types_Aggregate;
  /** fetch data from the table: "user_activity_types" using primary key columns */
  user_activity_types_by_pk?: Maybe<User_Activity_Types>;
  /** fetch data from the table in a streaming manner: "user_activity_types" */
  user_activity_types_stream: Array<User_Activity_Types>;
  /** fetch data from the table: "user_profile" */
  user_profile: Array<User_Profile>;
  /** fetch aggregated fields from the table: "user_profile" */
  user_profile_aggregate: User_Profile_Aggregate;
  /** fetch data from the table in a streaming manner: "user_profile" */
  user_profile_stream: Array<User_Profile>;
  /** fetch data from the table: "users" */
  users: Array<Users>;
  /** fetch aggregated fields from the table: "users" */
  users_aggregate: Users_Aggregate;
  /** fetch data from the table: "users" using primary key columns */
  users_by_pk?: Maybe<Users>;
  /** fetch data from the table in a streaming manner: "users" */
  users_stream: Array<Users>;
};


export type Subscription_RootAuth_MethodArgs = {
  distinct_on?: InputMaybe<Array<Auth_Method_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Method_Order_By>>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};


export type Subscription_RootAuth_Method_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Auth_Method_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Auth_Method_Order_By>>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};


export type Subscription_RootAuth_Method_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootAuth_Method_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Auth_Method_Stream_Cursor_Input>>;
  where?: InputMaybe<Auth_Method_Bool_Exp>;
};


export type Subscription_RootAward_Receiver_TagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


export type Subscription_RootAward_Receiver_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receiver_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receiver_Tags_Order_By>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


export type Subscription_RootAward_Receiver_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAward_Receiver_Tags_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Award_Receiver_Tags_Stream_Cursor_Input>>;
  where?: InputMaybe<Award_Receiver_Tags_Bool_Exp>;
};


export type Subscription_RootAward_ReceiversArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


export type Subscription_RootAward_Receivers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Receivers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Receivers_Order_By>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


export type Subscription_RootAward_Receivers_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAward_Receivers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Award_Receivers_Stream_Cursor_Input>>;
  where?: InputMaybe<Award_Receivers_Bool_Exp>;
};


export type Subscription_RootAward_Request_LogsArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


export type Subscription_RootAward_Request_Logs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Request_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Request_Logs_Order_By>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


export type Subscription_RootAward_Request_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAward_Request_Logs_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Award_Request_Logs_Stream_Cursor_Input>>;
  where?: InputMaybe<Award_Request_Logs_Bool_Exp>;
};


export type Subscription_RootAward_TagsArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


export type Subscription_RootAward_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Award_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Award_Tags_Order_By>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


export type Subscription_RootAward_Tags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAward_Tags_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Award_Tags_Stream_Cursor_Input>>;
  where?: InputMaybe<Award_Tags_Bool_Exp>;
};


export type Subscription_RootAwardsArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


export type Subscription_RootAwards_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Awards_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Awards_Order_By>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


export type Subscription_RootAwards_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAwards_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Awards_Stream_Cursor_Input>>;
  where?: InputMaybe<Awards_Bool_Exp>;
};


export type Subscription_RootClaim_StatusArgs = {
  distinct_on?: InputMaybe<Array<Claim_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Claim_Status_Order_By>>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};


export type Subscription_RootClaim_Status_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Claim_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Claim_Status_Order_By>>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};


export type Subscription_RootClaim_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootClaim_Status_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Claim_Status_Stream_Cursor_Input>>;
  where?: InputMaybe<Claim_Status_Bool_Exp>;
};


export type Subscription_RootConfigurationsArgs = {
  distinct_on?: InputMaybe<Array<Configurations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Configurations_Order_By>>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};


export type Subscription_RootConfigurations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Configurations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Configurations_Order_By>>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};


export type Subscription_RootConfigurations_By_PkArgs = {
  key: Scalars['String']['input'];
};


export type Subscription_RootConfigurations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Configurations_Stream_Cursor_Input>>;
  where?: InputMaybe<Configurations_Bool_Exp>;
};


export type Subscription_RootNotification_User_ReadsArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


export type Subscription_RootNotification_User_Reads_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notification_User_Reads_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_User_Reads_Order_By>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


export type Subscription_RootNotification_User_Reads_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootNotification_User_Reads_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Notification_User_Reads_Stream_Cursor_Input>>;
  where?: InputMaybe<Notification_User_Reads_Bool_Exp>;
};


export type Subscription_RootNotification_UsersArgs = {
  distinct_on?: InputMaybe<Array<Notification_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_Users_Order_By>>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};


export type Subscription_RootNotification_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notification_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notification_Users_Order_By>>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};


export type Subscription_RootNotification_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootNotification_Users_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Notification_Users_Stream_Cursor_Input>>;
  where?: InputMaybe<Notification_Users_Bool_Exp>;
};


export type Subscription_RootOrdersArgs = {
  distinct_on?: InputMaybe<Array<Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Orders_Order_By>>;
  where?: InputMaybe<Orders_Bool_Exp>;
};


export type Subscription_RootOrders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Orders_Order_By>>;
  where?: InputMaybe<Orders_Bool_Exp>;
};


export type Subscription_RootOrders_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootOrders_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Orders_Stream_Cursor_Input>>;
  where?: InputMaybe<Orders_Bool_Exp>;
};


export type Subscription_RootPostsArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


export type Subscription_RootPosts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Posts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Posts_Order_By>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


export type Subscription_RootPosts_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootPosts_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Posts_Stream_Cursor_Input>>;
  where?: InputMaybe<Posts_Bool_Exp>;
};


export type Subscription_RootPrivacyArgs = {
  distinct_on?: InputMaybe<Array<Privacy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Privacy_Order_By>>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};


export type Subscription_RootPrivacy_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Privacy_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Privacy_Order_By>>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};


export type Subscription_RootPrivacy_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootPrivacy_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Privacy_Stream_Cursor_Input>>;
  where?: InputMaybe<Privacy_Bool_Exp>;
};


export type Subscription_RootReference_FilesArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


export type Subscription_RootReference_Files_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Reference_Files_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Reference_Files_Order_By>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


export type Subscription_RootReference_Files_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootReference_Files_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Reference_Files_Stream_Cursor_Input>>;
  where?: InputMaybe<Reference_Files_Bool_Exp>;
};


export type Subscription_RootRequest_StatusArgs = {
  distinct_on?: InputMaybe<Array<Request_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Request_Status_Order_By>>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};


export type Subscription_RootRequest_Status_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Request_Status_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Request_Status_Order_By>>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};


export type Subscription_RootRequest_Status_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootRequest_Status_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Request_Status_Stream_Cursor_Input>>;
  where?: InputMaybe<Request_Status_Bool_Exp>;
};


export type Subscription_RootSystem_RolesArgs = {
  distinct_on?: InputMaybe<Array<System_Roles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Roles_Order_By>>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};


export type Subscription_RootSystem_Roles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_Roles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Roles_Order_By>>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};


export type Subscription_RootSystem_Roles_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootSystem_Roles_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<System_Roles_Stream_Cursor_Input>>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};


export type Subscription_RootSystem_User_ProfileArgs = {
  distinct_on?: InputMaybe<Array<System_User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_User_Profile_Order_By>>;
  where?: InputMaybe<System_User_Profile_Bool_Exp>;
};


export type Subscription_RootSystem_User_Profile_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_User_Profile_Order_By>>;
  where?: InputMaybe<System_User_Profile_Bool_Exp>;
};


export type Subscription_RootSystem_User_Profile_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<System_User_Profile_Stream_Cursor_Input>>;
  where?: InputMaybe<System_User_Profile_Bool_Exp>;
};


export type Subscription_RootSystem_UsersArgs = {
  distinct_on?: InputMaybe<Array<System_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Users_Order_By>>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};


export type Subscription_RootSystem_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<System_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<System_Users_Order_By>>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};


export type Subscription_RootSystem_Users_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootSystem_Users_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<System_Users_Stream_Cursor_Input>>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};


export type Subscription_RootTagsArgs = {
  distinct_on?: InputMaybe<Array<Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tags_Order_By>>;
  where?: InputMaybe<Tags_Bool_Exp>;
};


export type Subscription_RootTags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tags_Order_By>>;
  where?: InputMaybe<Tags_Bool_Exp>;
};


export type Subscription_RootTags_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootTags_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Tags_Stream_Cursor_Input>>;
  where?: InputMaybe<Tags_Bool_Exp>;
};


export type Subscription_RootToken_Usage_LogsArgs = {
  distinct_on?: InputMaybe<Array<Token_Usage_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Token_Usage_Logs_Order_By>>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};


export type Subscription_RootToken_Usage_Logs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Token_Usage_Logs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Token_Usage_Logs_Order_By>>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};


export type Subscription_RootToken_Usage_Logs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootToken_Usage_Logs_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Token_Usage_Logs_Stream_Cursor_Input>>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};


export type Subscription_RootUser_ActivitiesArgs = {
  distinct_on?: InputMaybe<Array<User_Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activities_Order_By>>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};


export type Subscription_RootUser_Activities_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Activities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activities_Order_By>>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};


export type Subscription_RootUser_Activities_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootUser_Activities_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Activities_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};


export type Subscription_RootUser_Activity_TypesArgs = {
  distinct_on?: InputMaybe<Array<User_Activity_Types_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activity_Types_Order_By>>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};


export type Subscription_RootUser_Activity_Types_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Activity_Types_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Activity_Types_Order_By>>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};


export type Subscription_RootUser_Activity_Types_By_PkArgs = {
  id: Scalars['String']['input'];
};


export type Subscription_RootUser_Activity_Types_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Activity_Types_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};


export type Subscription_RootUser_ProfileArgs = {
  distinct_on?: InputMaybe<Array<User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Profile_Order_By>>;
  where?: InputMaybe<User_Profile_Bool_Exp>;
};


export type Subscription_RootUser_Profile_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Profile_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Profile_Order_By>>;
  where?: InputMaybe<User_Profile_Bool_Exp>;
};


export type Subscription_RootUser_Profile_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Profile_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Profile_Bool_Exp>;
};


export type Subscription_RootUsersArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootUsers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootUsers_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootUsers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Users_Stream_Cursor_Input>>;
  where?: InputMaybe<Users_Bool_Exp>;
};

/** columns and relationships of "system_roles" */
export type System_Roles = {
  __typename?: 'system_roles';
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  permissions: Scalars['jsonb']['output'];
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "system_roles" */
export type System_RolesPermissionsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "system_roles" */
export type System_Roles_Aggregate = {
  __typename?: 'system_roles_aggregate';
  aggregate?: Maybe<System_Roles_Aggregate_Fields>;
  nodes: Array<System_Roles>;
};

/** aggregate fields of "system_roles" */
export type System_Roles_Aggregate_Fields = {
  __typename?: 'system_roles_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<System_Roles_Max_Fields>;
  min?: Maybe<System_Roles_Min_Fields>;
};


/** aggregate fields of "system_roles" */
export type System_Roles_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<System_Roles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type System_Roles_Append_Input = {
  permissions?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "system_roles". All fields are combined with a logical 'AND'. */
export type System_Roles_Bool_Exp = {
  _and?: InputMaybe<Array<System_Roles_Bool_Exp>>;
  _not?: InputMaybe<System_Roles_Bool_Exp>;
  _or?: InputMaybe<Array<System_Roles_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  permissions?: InputMaybe<Jsonb_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "system_roles" */
export type System_Roles_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'system_roles_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type System_Roles_Delete_At_Path_Input = {
  permissions?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type System_Roles_Delete_Elem_Input = {
  permissions?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type System_Roles_Delete_Key_Input = {
  permissions?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "system_roles" */
export type System_Roles_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type System_Roles_Max_Fields = {
  __typename?: 'system_roles_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type System_Roles_Min_Fields = {
  __typename?: 'system_roles_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "system_roles" */
export type System_Roles_Mutation_Response = {
  __typename?: 'system_roles_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<System_Roles>;
};

/** input type for inserting object relation for remote table "system_roles" */
export type System_Roles_Obj_Rel_Insert_Input = {
  data: System_Roles_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<System_Roles_On_Conflict>;
};

/** on_conflict condition type for table "system_roles" */
export type System_Roles_On_Conflict = {
  constraint: System_Roles_Constraint;
  update_columns?: Array<System_Roles_Update_Column>;
  where?: InputMaybe<System_Roles_Bool_Exp>;
};

/** Ordering options when selecting data from "system_roles". */
export type System_Roles_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  permissions?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** primary key columns input for table: system_roles */
export type System_Roles_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type System_Roles_Prepend_Input = {
  permissions?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "system_roles" */
export type System_Roles_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'name'
  /** column name */
  | 'permissions'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "system_roles" */
export type System_Roles_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "system_roles" */
export type System_Roles_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: System_Roles_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type System_Roles_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "system_roles" */
export type System_Roles_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'name'
  /** column name */
  | 'permissions'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type System_Roles_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<System_Roles_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<System_Roles_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<System_Roles_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<System_Roles_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<System_Roles_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<System_Roles_Set_Input>;
  /** filter the rows which have to be updated */
  where: System_Roles_Bool_Exp;
};

/** columns and relationships of "system_user_profile" */
export type System_User_Profile = {
  __typename?: 'system_user_profile';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  role?: Maybe<System_Roles>;
  roleId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregated selection of "system_user_profile" */
export type System_User_Profile_Aggregate = {
  __typename?: 'system_user_profile_aggregate';
  aggregate?: Maybe<System_User_Profile_Aggregate_Fields>;
  nodes: Array<System_User_Profile>;
};

/** aggregate fields of "system_user_profile" */
export type System_User_Profile_Aggregate_Fields = {
  __typename?: 'system_user_profile_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<System_User_Profile_Max_Fields>;
  min?: Maybe<System_User_Profile_Min_Fields>;
};


/** aggregate fields of "system_user_profile" */
export type System_User_Profile_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<System_User_Profile_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "system_user_profile". All fields are combined with a logical 'AND'. */
export type System_User_Profile_Bool_Exp = {
  _and?: InputMaybe<Array<System_User_Profile_Bool_Exp>>;
  _not?: InputMaybe<System_User_Profile_Bool_Exp>;
  _or?: InputMaybe<Array<System_User_Profile_Bool_Exp>>;
  address?: InputMaybe<String_Comparison_Exp>;
  avatarUrl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  role?: InputMaybe<System_Roles_Bool_Exp>;
  roleId?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
};

/** input type for inserting data into table "system_user_profile" */
export type System_User_Profile_Insert_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<System_Roles_Obj_Rel_Insert_Input>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type System_User_Profile_Max_Fields = {
  __typename?: 'system_user_profile_max_fields';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  roleId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type System_User_Profile_Min_Fields = {
  __typename?: 'system_user_profile_min_fields';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  roleId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "system_user_profile" */
export type System_User_Profile_Mutation_Response = {
  __typename?: 'system_user_profile_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<System_User_Profile>;
};

/** Ordering options when selecting data from "system_user_profile". */
export type System_User_Profile_Order_By = {
  address?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  role?: InputMaybe<System_Roles_Order_By>;
  roleId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
};

/** select columns of table "system_user_profile" */
export type System_User_Profile_Select_Column =
  /** column name */
  | 'address'
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'email'
  /** column name */
  | 'id'
  /** column name */
  | 'name'
  /** column name */
  | 'roleId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "system_user_profile" */
export type System_User_Profile_Set_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "system_user_profile" */
export type System_User_Profile_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: System_User_Profile_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type System_User_Profile_Stream_Cursor_Value_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

export type System_User_Profile_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<System_User_Profile_Set_Input>;
  /** filter the rows which have to be updated */
  where: System_User_Profile_Bool_Exp;
};

/** columns and relationships of "system_users" */
export type System_Users = {
  __typename?: 'system_users';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdUser?: Maybe<System_Users>;
  email: Scalars['String']['output'];
  hashedPassword: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  /** An object relationship */
  role: System_Roles;
  roleId: Scalars['String']['output'];
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  updatedUser?: Maybe<System_Users>;
};

/** aggregated selection of "system_users" */
export type System_Users_Aggregate = {
  __typename?: 'system_users_aggregate';
  aggregate?: Maybe<System_Users_Aggregate_Fields>;
  nodes: Array<System_Users>;
};

/** aggregate fields of "system_users" */
export type System_Users_Aggregate_Fields = {
  __typename?: 'system_users_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<System_Users_Max_Fields>;
  min?: Maybe<System_Users_Min_Fields>;
};


/** aggregate fields of "system_users" */
export type System_Users_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<System_Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "system_users". All fields are combined with a logical 'AND'. */
export type System_Users_Bool_Exp = {
  _and?: InputMaybe<Array<System_Users_Bool_Exp>>;
  _not?: InputMaybe<System_Users_Bool_Exp>;
  _or?: InputMaybe<Array<System_Users_Bool_Exp>>;
  address?: InputMaybe<String_Comparison_Exp>;
  avatarUrl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdUser?: InputMaybe<System_Users_Bool_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  hashedPassword?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  role?: InputMaybe<System_Roles_Bool_Exp>;
  roleId?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  updatedUser?: InputMaybe<System_Users_Bool_Exp>;
};

/** unique or primary key constraints on table "system_users" */
export type System_Users_Constraint =
  /** unique or primary key constraint on columns "email" */
  | 'system_users_email_key'
  /** unique or primary key constraint on columns "id" */
  | 'system_users_pkey';

/** input type for inserting data into table "system_users" */
export type System_Users_Insert_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  email?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<System_Roles_Obj_Rel_Insert_Input>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  updatedUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type System_Users_Max_Fields = {
  __typename?: 'system_users_max_fields';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  hashedPassword?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  roleId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type System_Users_Min_Fields = {
  __typename?: 'system_users_min_fields';
  address?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  hashedPassword?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  roleId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "system_users" */
export type System_Users_Mutation_Response = {
  __typename?: 'system_users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<System_Users>;
};

/** input type for inserting object relation for remote table "system_users" */
export type System_Users_Obj_Rel_Insert_Input = {
  data: System_Users_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<System_Users_On_Conflict>;
};

/** on_conflict condition type for table "system_users" */
export type System_Users_On_Conflict = {
  constraint: System_Users_Constraint;
  update_columns?: Array<System_Users_Update_Column>;
  where?: InputMaybe<System_Users_Bool_Exp>;
};

/** Ordering options when selecting data from "system_users". */
export type System_Users_Order_By = {
  address?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdUser?: InputMaybe<System_Users_Order_By>;
  email?: InputMaybe<Order_By>;
  hashedPassword?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  role?: InputMaybe<System_Roles_Order_By>;
  roleId?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  updatedUser?: InputMaybe<System_Users_Order_By>;
};

/** primary key columns input for table: system_users */
export type System_Users_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "system_users" */
export type System_Users_Select_Column =
  /** column name */
  | 'address'
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'email'
  /** column name */
  | 'hashedPassword'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'roleId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "system_users" */
export type System_Users_Set_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "system_users" */
export type System_Users_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: System_Users_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type System_Users_Stream_Cursor_Value_Input = {
  address?: InputMaybe<Scalars['String']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "system_users" */
export type System_Users_Update_Column =
  /** column name */
  | 'address'
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'email'
  /** column name */
  | 'hashedPassword'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'roleId'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type System_Users_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<System_Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: System_Users_Bool_Exp;
};

/** columns and relationships of "tags" */
export type Tags = {
  __typename?: 'tags';
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdUser?: Maybe<System_Users>;
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  status: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  updatedUser?: Maybe<System_Users>;
};

/** aggregated selection of "tags" */
export type Tags_Aggregate = {
  __typename?: 'tags_aggregate';
  aggregate?: Maybe<Tags_Aggregate_Fields>;
  nodes: Array<Tags>;
};

/** aggregate fields of "tags" */
export type Tags_Aggregate_Fields = {
  __typename?: 'tags_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Tags_Max_Fields>;
  min?: Maybe<Tags_Min_Fields>;
};


/** aggregate fields of "tags" */
export type Tags_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "tags". All fields are combined with a logical 'AND'. */
export type Tags_Bool_Exp = {
  _and?: InputMaybe<Array<Tags_Bool_Exp>>;
  _not?: InputMaybe<Tags_Bool_Exp>;
  _or?: InputMaybe<Array<Tags_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdUser?: InputMaybe<System_Users_Bool_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  updatedUser?: InputMaybe<System_Users_Bool_Exp>;
};

/** unique or primary key constraints on table "tags" */
export type Tags_Constraint =
  /** unique or primary key constraint on columns "name" */
  | 'tags_name_unique_idx'
  /** unique or primary key constraint on columns "id" */
  | 'tags_pkey';

/** input type for inserting data into table "tags" */
export type Tags_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  updatedUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Tags_Max_Fields = {
  __typename?: 'tags_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type Tags_Min_Fields = {
  __typename?: 'tags_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "tags" */
export type Tags_Mutation_Response = {
  __typename?: 'tags_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Tags>;
};

/** input type for inserting object relation for remote table "tags" */
export type Tags_Obj_Rel_Insert_Input = {
  data: Tags_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Tags_On_Conflict>;
};

/** on_conflict condition type for table "tags" */
export type Tags_On_Conflict = {
  constraint: Tags_Constraint;
  update_columns?: Array<Tags_Update_Column>;
  where?: InputMaybe<Tags_Bool_Exp>;
};

/** Ordering options when selecting data from "tags". */
export type Tags_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdUser?: InputMaybe<System_Users_Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  updatedUser?: InputMaybe<System_Users_Order_By>;
};

/** primary key columns input for table: tags */
export type Tags_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "tags" */
export type Tags_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

/** input type for updating data in table "tags" */
export type Tags_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "tags" */
export type Tags_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Tags_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Tags_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "tags" */
export type Tags_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'name'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy';

export type Tags_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Tags_Set_Input>;
  /** filter the rows which have to be updated */
  where: Tags_Bool_Exp;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type Timestamptz_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamptz']['input']>;
  _gt?: InputMaybe<Scalars['timestamptz']['input']>;
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
  _neq?: InputMaybe<Scalars['timestamptz']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
};

/** columns and relationships of "token_usage_logs" */
export type Token_Usage_Logs = {
  __typename?: 'token_usage_logs';
  completionTokens: Scalars['Int']['output'];
  costUsd?: Maybe<Scalars['numeric']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  promptTokens: Scalars['Int']['output'];
  responseData?: Maybe<Scalars['jsonb']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  totalTokens: Scalars['Int']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  userId: Scalars['uuid']['output'];
};


/** columns and relationships of "token_usage_logs" */
export type Token_Usage_LogsResponseDataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "token_usage_logs" */
export type Token_Usage_Logs_Aggregate = {
  __typename?: 'token_usage_logs_aggregate';
  aggregate?: Maybe<Token_Usage_Logs_Aggregate_Fields>;
  nodes: Array<Token_Usage_Logs>;
};

/** aggregate fields of "token_usage_logs" */
export type Token_Usage_Logs_Aggregate_Fields = {
  __typename?: 'token_usage_logs_aggregate_fields';
  avg?: Maybe<Token_Usage_Logs_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Token_Usage_Logs_Max_Fields>;
  min?: Maybe<Token_Usage_Logs_Min_Fields>;
  stddev?: Maybe<Token_Usage_Logs_Stddev_Fields>;
  stddev_pop?: Maybe<Token_Usage_Logs_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Token_Usage_Logs_Stddev_Samp_Fields>;
  sum?: Maybe<Token_Usage_Logs_Sum_Fields>;
  var_pop?: Maybe<Token_Usage_Logs_Var_Pop_Fields>;
  var_samp?: Maybe<Token_Usage_Logs_Var_Samp_Fields>;
  variance?: Maybe<Token_Usage_Logs_Variance_Fields>;
};


/** aggregate fields of "token_usage_logs" */
export type Token_Usage_Logs_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Token_Usage_Logs_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Token_Usage_Logs_Append_Input = {
  responseData?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate avg on columns */
export type Token_Usage_Logs_Avg_Fields = {
  __typename?: 'token_usage_logs_avg_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "token_usage_logs". All fields are combined with a logical 'AND'. */
export type Token_Usage_Logs_Bool_Exp = {
  _and?: InputMaybe<Array<Token_Usage_Logs_Bool_Exp>>;
  _not?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
  _or?: InputMaybe<Array<Token_Usage_Logs_Bool_Exp>>;
  completionTokens?: InputMaybe<Int_Comparison_Exp>;
  costUsd?: InputMaybe<Numeric_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  promptTokens?: InputMaybe<Int_Comparison_Exp>;
  responseData?: InputMaybe<Jsonb_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  totalTokens?: InputMaybe<Int_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "token_usage_logs" */
export type Token_Usage_Logs_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'token_usage_logs_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Token_Usage_Logs_Delete_At_Path_Input = {
  responseData?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Token_Usage_Logs_Delete_Elem_Input = {
  responseData?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Token_Usage_Logs_Delete_Key_Input = {
  responseData?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "token_usage_logs" */
export type Token_Usage_Logs_Inc_Input = {
  completionTokens?: InputMaybe<Scalars['Int']['input']>;
  costUsd?: InputMaybe<Scalars['numeric']['input']>;
  promptTokens?: InputMaybe<Scalars['Int']['input']>;
  totalTokens?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "token_usage_logs" */
export type Token_Usage_Logs_Insert_Input = {
  completionTokens?: InputMaybe<Scalars['Int']['input']>;
  costUsd?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  promptTokens?: InputMaybe<Scalars['Int']['input']>;
  responseData?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  totalTokens?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Token_Usage_Logs_Max_Fields = {
  __typename?: 'token_usage_logs_max_fields';
  completionTokens?: Maybe<Scalars['Int']['output']>;
  costUsd?: Maybe<Scalars['numeric']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  promptTokens?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  totalTokens?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type Token_Usage_Logs_Min_Fields = {
  __typename?: 'token_usage_logs_min_fields';
  completionTokens?: Maybe<Scalars['Int']['output']>;
  costUsd?: Maybe<Scalars['numeric']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  promptTokens?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  totalTokens?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "token_usage_logs" */
export type Token_Usage_Logs_Mutation_Response = {
  __typename?: 'token_usage_logs_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Token_Usage_Logs>;
};

/** on_conflict condition type for table "token_usage_logs" */
export type Token_Usage_Logs_On_Conflict = {
  constraint: Token_Usage_Logs_Constraint;
  update_columns?: Array<Token_Usage_Logs_Update_Column>;
  where?: InputMaybe<Token_Usage_Logs_Bool_Exp>;
};

/** Ordering options when selecting data from "token_usage_logs". */
export type Token_Usage_Logs_Order_By = {
  completionTokens?: InputMaybe<Order_By>;
  costUsd?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  promptTokens?: InputMaybe<Order_By>;
  responseData?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  totalTokens?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: token_usage_logs */
export type Token_Usage_Logs_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Token_Usage_Logs_Prepend_Input = {
  responseData?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "token_usage_logs" */
export type Token_Usage_Logs_Select_Column =
  /** column name */
  | 'completionTokens'
  /** column name */
  | 'costUsd'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'promptTokens'
  /** column name */
  | 'responseData'
  /** column name */
  | 'status'
  /** column name */
  | 'totalTokens'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'userId';

/** input type for updating data in table "token_usage_logs" */
export type Token_Usage_Logs_Set_Input = {
  completionTokens?: InputMaybe<Scalars['Int']['input']>;
  costUsd?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  promptTokens?: InputMaybe<Scalars['Int']['input']>;
  responseData?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  totalTokens?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate stddev on columns */
export type Token_Usage_Logs_Stddev_Fields = {
  __typename?: 'token_usage_logs_stddev_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Token_Usage_Logs_Stddev_Pop_Fields = {
  __typename?: 'token_usage_logs_stddev_pop_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Token_Usage_Logs_Stddev_Samp_Fields = {
  __typename?: 'token_usage_logs_stddev_samp_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "token_usage_logs" */
export type Token_Usage_Logs_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Token_Usage_Logs_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Token_Usage_Logs_Stream_Cursor_Value_Input = {
  completionTokens?: InputMaybe<Scalars['Int']['input']>;
  costUsd?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  promptTokens?: InputMaybe<Scalars['Int']['input']>;
  responseData?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  totalTokens?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type Token_Usage_Logs_Sum_Fields = {
  __typename?: 'token_usage_logs_sum_fields';
  completionTokens?: Maybe<Scalars['Int']['output']>;
  costUsd?: Maybe<Scalars['numeric']['output']>;
  promptTokens?: Maybe<Scalars['Int']['output']>;
  totalTokens?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "token_usage_logs" */
export type Token_Usage_Logs_Update_Column =
  /** column name */
  | 'completionTokens'
  /** column name */
  | 'costUsd'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'id'
  /** column name */
  | 'promptTokens'
  /** column name */
  | 'responseData'
  /** column name */
  | 'status'
  /** column name */
  | 'totalTokens'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'userId';

export type Token_Usage_Logs_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Token_Usage_Logs_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Token_Usage_Logs_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Token_Usage_Logs_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Token_Usage_Logs_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Token_Usage_Logs_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Token_Usage_Logs_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Token_Usage_Logs_Set_Input>;
  /** filter the rows which have to be updated */
  where: Token_Usage_Logs_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Token_Usage_Logs_Var_Pop_Fields = {
  __typename?: 'token_usage_logs_var_pop_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Token_Usage_Logs_Var_Samp_Fields = {
  __typename?: 'token_usage_logs_var_samp_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Token_Usage_Logs_Variance_Fields = {
  __typename?: 'token_usage_logs_variance_fields';
  completionTokens?: Maybe<Scalars['Float']['output']>;
  costUsd?: Maybe<Scalars['Float']['output']>;
  promptTokens?: Maybe<Scalars['Float']['output']>;
  totalTokens?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "user_activities" */
export type User_Activities = {
  __typename?: 'user_activities';
  createdAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  ip?: Maybe<Scalars['inet']['output']>;
  metadata?: Maybe<Scalars['json']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  type: User_Activity_Types_Enum;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Users;
  userId: Scalars['uuid']['output'];
};


/** columns and relationships of "user_activities" */
export type User_ActivitiesMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "user_activities" */
export type User_Activities_Aggregate = {
  __typename?: 'user_activities_aggregate';
  aggregate?: Maybe<User_Activities_Aggregate_Fields>;
  nodes: Array<User_Activities>;
};

/** aggregate fields of "user_activities" */
export type User_Activities_Aggregate_Fields = {
  __typename?: 'user_activities_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<User_Activities_Max_Fields>;
  min?: Maybe<User_Activities_Min_Fields>;
};


/** aggregate fields of "user_activities" */
export type User_Activities_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<User_Activities_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "user_activities". All fields are combined with a logical 'AND'. */
export type User_Activities_Bool_Exp = {
  _and?: InputMaybe<Array<User_Activities_Bool_Exp>>;
  _not?: InputMaybe<User_Activities_Bool_Exp>;
  _or?: InputMaybe<Array<User_Activities_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  ip?: InputMaybe<Inet_Comparison_Exp>;
  metadata?: InputMaybe<Json_Comparison_Exp>;
  platform?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<User_Activity_Types_Enum_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  userId?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "user_activities" */
export type User_Activities_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'user_activities_pkey';

/** input type for inserting data into table "user_activities" */
export type User_Activities_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ip?: InputMaybe<Scalars['inet']['input']>;
  metadata?: InputMaybe<Scalars['json']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<User_Activity_Types_Enum>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type User_Activities_Max_Fields = {
  __typename?: 'user_activities_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type User_Activities_Min_Fields = {
  __typename?: 'user_activities_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userId?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "user_activities" */
export type User_Activities_Mutation_Response = {
  __typename?: 'user_activities_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<User_Activities>;
};

/** on_conflict condition type for table "user_activities" */
export type User_Activities_On_Conflict = {
  constraint: User_Activities_Constraint;
  update_columns?: Array<User_Activities_Update_Column>;
  where?: InputMaybe<User_Activities_Bool_Exp>;
};

/** Ordering options when selecting data from "user_activities". */
export type User_Activities_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  ip?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  platform?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  userId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: user_activities */
export type User_Activities_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "user_activities" */
export type User_Activities_Select_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'id'
  /** column name */
  | 'ip'
  /** column name */
  | 'metadata'
  /** column name */
  | 'platform'
  /** column name */
  | 'type'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'userId';

/** input type for updating data in table "user_activities" */
export type User_Activities_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ip?: InputMaybe<Scalars['inet']['input']>;
  metadata?: InputMaybe<Scalars['json']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<User_Activity_Types_Enum>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "user_activities" */
export type User_Activities_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Activities_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Activities_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ip?: InputMaybe<Scalars['inet']['input']>;
  metadata?: InputMaybe<Scalars['json']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<User_Activity_Types_Enum>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userId?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "user_activities" */
export type User_Activities_Update_Column =
  /** column name */
  | 'createdAt'
  /** column name */
  | 'id'
  /** column name */
  | 'ip'
  /** column name */
  | 'metadata'
  /** column name */
  | 'platform'
  /** column name */
  | 'type'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'userId';

export type User_Activities_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<User_Activities_Set_Input>;
  /** filter the rows which have to be updated */
  where: User_Activities_Bool_Exp;
};

/** columns and relationships of "user_activity_types" */
export type User_Activity_Types = {
  __typename?: 'user_activity_types';
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
};

/** aggregated selection of "user_activity_types" */
export type User_Activity_Types_Aggregate = {
  __typename?: 'user_activity_types_aggregate';
  aggregate?: Maybe<User_Activity_Types_Aggregate_Fields>;
  nodes: Array<User_Activity_Types>;
};

/** aggregate fields of "user_activity_types" */
export type User_Activity_Types_Aggregate_Fields = {
  __typename?: 'user_activity_types_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<User_Activity_Types_Max_Fields>;
  min?: Maybe<User_Activity_Types_Min_Fields>;
};


/** aggregate fields of "user_activity_types" */
export type User_Activity_Types_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<User_Activity_Types_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "user_activity_types". All fields are combined with a logical 'AND'. */
export type User_Activity_Types_Bool_Exp = {
  _and?: InputMaybe<Array<User_Activity_Types_Bool_Exp>>;
  _not?: InputMaybe<User_Activity_Types_Bool_Exp>;
  _or?: InputMaybe<Array<User_Activity_Types_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "user_activity_types" */
export type User_Activity_Types_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'user_activity_types_pkey';

export type User_Activity_Types_Enum =
  /** login */
  | 'L'
  /** logout */
  | 'LO'
  /** otp */
  | 'O';

/** Boolean expression to compare columns of type "user_activity_types_enum". All fields are combined with logical 'AND'. */
export type User_Activity_Types_Enum_Comparison_Exp = {
  _eq?: InputMaybe<User_Activity_Types_Enum>;
  _in?: InputMaybe<Array<User_Activity_Types_Enum>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<User_Activity_Types_Enum>;
  _nin?: InputMaybe<Array<User_Activity_Types_Enum>>;
};

/** input type for inserting data into table "user_activity_types" */
export type User_Activity_Types_Insert_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type User_Activity_Types_Max_Fields = {
  __typename?: 'user_activity_types_max_fields';
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type User_Activity_Types_Min_Fields = {
  __typename?: 'user_activity_types_min_fields';
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "user_activity_types" */
export type User_Activity_Types_Mutation_Response = {
  __typename?: 'user_activity_types_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<User_Activity_Types>;
};

/** on_conflict condition type for table "user_activity_types" */
export type User_Activity_Types_On_Conflict = {
  constraint: User_Activity_Types_Constraint;
  update_columns?: Array<User_Activity_Types_Update_Column>;
  where?: InputMaybe<User_Activity_Types_Bool_Exp>;
};

/** Ordering options when selecting data from "user_activity_types". */
export type User_Activity_Types_Order_By = {
  description?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
};

/** primary key columns input for table: user_activity_types */
export type User_Activity_Types_Pk_Columns_Input = {
  id: Scalars['String']['input'];
};

/** select columns of table "user_activity_types" */
export type User_Activity_Types_Select_Column =
  /** column name */
  | 'description'
  /** column name */
  | 'id';

/** input type for updating data in table "user_activity_types" */
export type User_Activity_Types_Set_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "user_activity_types" */
export type User_Activity_Types_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Activity_Types_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Activity_Types_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "user_activity_types" */
export type User_Activity_Types_Update_Column =
  /** column name */
  | 'description'
  /** column name */
  | 'id';

export type User_Activity_Types_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<User_Activity_Types_Set_Input>;
  /** filter the rows which have to be updated */
  where: User_Activity_Types_Bool_Exp;
};

/** columns and relationships of "user_profile" */
export type User_Profile = {
  __typename?: 'user_profile';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  settings?: Maybe<Scalars['jsonb']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
};


/** columns and relationships of "user_profile" */
export type User_ProfileSettingsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "user_profile" */
export type User_Profile_Aggregate = {
  __typename?: 'user_profile_aggregate';
  aggregate?: Maybe<User_Profile_Aggregate_Fields>;
  nodes: Array<User_Profile>;
};

/** aggregate fields of "user_profile" */
export type User_Profile_Aggregate_Fields = {
  __typename?: 'user_profile_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<User_Profile_Max_Fields>;
  min?: Maybe<User_Profile_Min_Fields>;
};


/** aggregate fields of "user_profile" */
export type User_Profile_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<User_Profile_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type User_Profile_Append_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** Boolean expression to filter rows from the table "user_profile". All fields are combined with a logical 'AND'. */
export type User_Profile_Bool_Exp = {
  _and?: InputMaybe<Array<User_Profile_Bool_Exp>>;
  _not?: InputMaybe<User_Profile_Bool_Exp>;
  _or?: InputMaybe<Array<User_Profile_Bool_Exp>>;
  avatarUrl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  displayName?: InputMaybe<String_Comparison_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  facebookId?: InputMaybe<String_Comparison_Exp>;
  firstName?: InputMaybe<String_Comparison_Exp>;
  googleId?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  lastName?: InputMaybe<String_Comparison_Exp>;
  linkedInId?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  settings?: InputMaybe<Jsonb_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  wallpaperUrl?: InputMaybe<String_Comparison_Exp>;
};

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type User_Profile_Delete_At_Path_Input = {
  settings?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type User_Profile_Delete_Elem_Input = {
  settings?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type User_Profile_Delete_Key_Input = {
  settings?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "user_profile" */
export type User_Profile_Insert_Input = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type User_Profile_Max_Fields = {
  __typename?: 'user_profile_max_fields';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type User_Profile_Min_Fields = {
  __typename?: 'user_profile_min_fields';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "user_profile" */
export type User_Profile_Mutation_Response = {
  __typename?: 'user_profile_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<User_Profile>;
};

/** Ordering options when selecting data from "user_profile". */
export type User_Profile_Order_By = {
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  displayName?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  facebookId?: InputMaybe<Order_By>;
  firstName?: InputMaybe<Order_By>;
  googleId?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  lastName?: InputMaybe<Order_By>;
  linkedInId?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  settings?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  wallpaperUrl?: InputMaybe<Order_By>;
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type User_Profile_Prepend_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "user_profile" */
export type User_Profile_Select_Column =
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'displayName'
  /** column name */
  | 'email'
  /** column name */
  | 'facebookId'
  /** column name */
  | 'firstName'
  /** column name */
  | 'googleId'
  /** column name */
  | 'id'
  /** column name */
  | 'lastName'
  /** column name */
  | 'linkedInId'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'settings'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'wallpaperUrl';

/** input type for updating data in table "user_profile" */
export type User_Profile_Set_Input = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "user_profile" */
export type User_Profile_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Profile_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Profile_Stream_Cursor_Value_Input = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
};

export type User_Profile_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<User_Profile_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<User_Profile_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<User_Profile_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<User_Profile_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<User_Profile_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<User_Profile_Set_Input>;
  /** filter the rows which have to be updated */
  where: User_Profile_Bool_Exp;
};

/** columns and relationships of "users" */
export type Users = {
  __typename?: 'users';
  authMethod?: Maybe<Scalars['String']['output']>;
  authenticatedAt?: Maybe<Scalars['timestamptz']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  createdBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  createdSystemUser?: Maybe<System_Users>;
  /** An object relationship */
  createdUser?: Maybe<Users>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstLoginAt?: Maybe<Scalars['timestamptz']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  hashedPassword?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  keywords?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneCode?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  quotaTokens?: Maybe<Scalars['Int']['output']>;
  settings?: Maybe<Scalars['jsonb']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  updatedSystemUser?: Maybe<System_Users>;
  /** An object relationship */
  updatedUser?: Maybe<Users>;
  usedTokens?: Maybe<Scalars['Int']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
  zaloId?: Maybe<Scalars['String']['output']>;
};


/** columns and relationships of "users" */
export type UsersSettingsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "users" */
export type Users_Aggregate = {
  __typename?: 'users_aggregate';
  aggregate?: Maybe<Users_Aggregate_Fields>;
  nodes: Array<Users>;
};

/** aggregate fields of "users" */
export type Users_Aggregate_Fields = {
  __typename?: 'users_aggregate_fields';
  avg?: Maybe<Users_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Users_Max_Fields>;
  min?: Maybe<Users_Min_Fields>;
  stddev?: Maybe<Users_Stddev_Fields>;
  stddev_pop?: Maybe<Users_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Users_Stddev_Samp_Fields>;
  sum?: Maybe<Users_Sum_Fields>;
  var_pop?: Maybe<Users_Var_Pop_Fields>;
  var_samp?: Maybe<Users_Var_Samp_Fields>;
  variance?: Maybe<Users_Variance_Fields>;
};


/** aggregate fields of "users" */
export type Users_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Users_Append_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate avg on columns */
export type Users_Avg_Fields = {
  __typename?: 'users_avg_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "users". All fields are combined with a logical 'AND'. */
export type Users_Bool_Exp = {
  _and?: InputMaybe<Array<Users_Bool_Exp>>;
  _not?: InputMaybe<Users_Bool_Exp>;
  _or?: InputMaybe<Array<Users_Bool_Exp>>;
  authMethod?: InputMaybe<String_Comparison_Exp>;
  authenticatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  avatarUrl?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  createdBy?: InputMaybe<Uuid_Comparison_Exp>;
  createdSystemUser?: InputMaybe<System_Users_Bool_Exp>;
  createdUser?: InputMaybe<Users_Bool_Exp>;
  displayName?: InputMaybe<String_Comparison_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  facebookId?: InputMaybe<String_Comparison_Exp>;
  firstLoginAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  firstName?: InputMaybe<String_Comparison_Exp>;
  googleId?: InputMaybe<String_Comparison_Exp>;
  hashedPassword?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  keywords?: InputMaybe<String_Comparison_Exp>;
  lastName?: InputMaybe<String_Comparison_Exp>;
  linkedInId?: InputMaybe<String_Comparison_Exp>;
  phoneCode?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  quotaTokens?: InputMaybe<Int_Comparison_Exp>;
  settings?: InputMaybe<Jsonb_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedBy?: InputMaybe<Uuid_Comparison_Exp>;
  updatedSystemUser?: InputMaybe<System_Users_Bool_Exp>;
  updatedUser?: InputMaybe<Users_Bool_Exp>;
  usedTokens?: InputMaybe<Int_Comparison_Exp>;
  wallpaperUrl?: InputMaybe<String_Comparison_Exp>;
  zaloId?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "users" */
export type Users_Constraint =
  /** unique or primary key constraint on columns "id" */
  | 'users_pkey';

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Users_Delete_At_Path_Input = {
  settings?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Users_Delete_Elem_Input = {
  settings?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Users_Delete_Key_Input = {
  settings?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "users" */
export type Users_Inc_Input = {
  quotaTokens?: InputMaybe<Scalars['Int']['input']>;
  usedTokens?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "users" */
export type Users_Insert_Input = {
  authMethod?: InputMaybe<Scalars['String']['input']>;
  authenticatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  createdSystemUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  createdUser?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstLoginAt?: InputMaybe<Scalars['timestamptz']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneCode?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  quotaTokens?: InputMaybe<Scalars['Int']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  updatedSystemUser?: InputMaybe<System_Users_Obj_Rel_Insert_Input>;
  updatedUser?: InputMaybe<Users_Obj_Rel_Insert_Input>;
  usedTokens?: InputMaybe<Scalars['Int']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
  zaloId?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Users_Max_Fields = {
  __typename?: 'users_max_fields';
  authMethod?: Maybe<Scalars['String']['output']>;
  authenticatedAt?: Maybe<Scalars['timestamptz']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstLoginAt?: Maybe<Scalars['timestamptz']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  hashedPassword?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneCode?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  quotaTokens?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  usedTokens?: Maybe<Scalars['Int']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
  zaloId?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Users_Min_Fields = {
  __typename?: 'users_min_fields';
  authMethod?: Maybe<Scalars['String']['output']>;
  authenticatedAt?: Maybe<Scalars['timestamptz']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  createdBy?: Maybe<Scalars['uuid']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facebookId?: Maybe<Scalars['String']['output']>;
  firstLoginAt?: Maybe<Scalars['timestamptz']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  googleId?: Maybe<Scalars['String']['output']>;
  hashedPassword?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  keywords?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  linkedInId?: Maybe<Scalars['String']['output']>;
  phoneCode?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  quotaTokens?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedBy?: Maybe<Scalars['uuid']['output']>;
  usedTokens?: Maybe<Scalars['Int']['output']>;
  wallpaperUrl?: Maybe<Scalars['String']['output']>;
  zaloId?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "users" */
export type Users_Mutation_Response = {
  __typename?: 'users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Users>;
};

/** input type for inserting object relation for remote table "users" */
export type Users_Obj_Rel_Insert_Input = {
  data: Users_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Users_On_Conflict>;
};

/** on_conflict condition type for table "users" */
export type Users_On_Conflict = {
  constraint: Users_Constraint;
  update_columns?: Array<Users_Update_Column>;
  where?: InputMaybe<Users_Bool_Exp>;
};

/** Ordering options when selecting data from "users". */
export type Users_Order_By = {
  authMethod?: InputMaybe<Order_By>;
  authenticatedAt?: InputMaybe<Order_By>;
  avatarUrl?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  createdBy?: InputMaybe<Order_By>;
  createdSystemUser?: InputMaybe<System_Users_Order_By>;
  createdUser?: InputMaybe<Users_Order_By>;
  displayName?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  facebookId?: InputMaybe<Order_By>;
  firstLoginAt?: InputMaybe<Order_By>;
  firstName?: InputMaybe<Order_By>;
  googleId?: InputMaybe<Order_By>;
  hashedPassword?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  keywords?: InputMaybe<Order_By>;
  lastName?: InputMaybe<Order_By>;
  linkedInId?: InputMaybe<Order_By>;
  phoneCode?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  quotaTokens?: InputMaybe<Order_By>;
  settings?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  updatedBy?: InputMaybe<Order_By>;
  updatedSystemUser?: InputMaybe<System_Users_Order_By>;
  updatedUser?: InputMaybe<Users_Order_By>;
  usedTokens?: InputMaybe<Order_By>;
  wallpaperUrl?: InputMaybe<Order_By>;
  zaloId?: InputMaybe<Order_By>;
};

/** primary key columns input for table: users */
export type Users_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Users_Prepend_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "users" */
export type Users_Select_Column =
  /** column name */
  | 'authMethod'
  /** column name */
  | 'authenticatedAt'
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'displayName'
  /** column name */
  | 'email'
  /** column name */
  | 'facebookId'
  /** column name */
  | 'firstLoginAt'
  /** column name */
  | 'firstName'
  /** column name */
  | 'googleId'
  /** column name */
  | 'hashedPassword'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'lastName'
  /** column name */
  | 'linkedInId'
  /** column name */
  | 'phoneCode'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'quotaTokens'
  /** column name */
  | 'settings'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'usedTokens'
  /** column name */
  | 'wallpaperUrl'
  /** column name */
  | 'zaloId';

/** input type for updating data in table "users" */
export type Users_Set_Input = {
  authMethod?: InputMaybe<Scalars['String']['input']>;
  authenticatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstLoginAt?: InputMaybe<Scalars['timestamptz']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneCode?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  quotaTokens?: InputMaybe<Scalars['Int']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  usedTokens?: InputMaybe<Scalars['Int']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
  zaloId?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Users_Stddev_Fields = {
  __typename?: 'users_stddev_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Users_Stddev_Pop_Fields = {
  __typename?: 'users_stddev_pop_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Users_Stddev_Samp_Fields = {
  __typename?: 'users_stddev_samp_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "users" */
export type Users_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Users_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Users_Stream_Cursor_Value_Input = {
  authMethod?: InputMaybe<Scalars['String']['input']>;
  authenticatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  createdBy?: InputMaybe<Scalars['uuid']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  facebookId?: InputMaybe<Scalars['String']['input']>;
  firstLoginAt?: InputMaybe<Scalars['timestamptz']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  googleId?: InputMaybe<Scalars['String']['input']>;
  hashedPassword?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  keywords?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  linkedInId?: InputMaybe<Scalars['String']['input']>;
  phoneCode?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  quotaTokens?: InputMaybe<Scalars['Int']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedBy?: InputMaybe<Scalars['uuid']['input']>;
  usedTokens?: InputMaybe<Scalars['Int']['input']>;
  wallpaperUrl?: InputMaybe<Scalars['String']['input']>;
  zaloId?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Users_Sum_Fields = {
  __typename?: 'users_sum_fields';
  quotaTokens?: Maybe<Scalars['Int']['output']>;
  usedTokens?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "users" */
export type Users_Update_Column =
  /** column name */
  | 'authMethod'
  /** column name */
  | 'authenticatedAt'
  /** column name */
  | 'avatarUrl'
  /** column name */
  | 'createdAt'
  /** column name */
  | 'createdBy'
  /** column name */
  | 'displayName'
  /** column name */
  | 'email'
  /** column name */
  | 'facebookId'
  /** column name */
  | 'firstLoginAt'
  /** column name */
  | 'firstName'
  /** column name */
  | 'googleId'
  /** column name */
  | 'hashedPassword'
  /** column name */
  | 'id'
  /** column name */
  | 'keywords'
  /** column name */
  | 'lastName'
  /** column name */
  | 'linkedInId'
  /** column name */
  | 'phoneCode'
  /** column name */
  | 'phoneNumber'
  /** column name */
  | 'quotaTokens'
  /** column name */
  | 'settings'
  /** column name */
  | 'status'
  /** column name */
  | 'updatedAt'
  /** column name */
  | 'updatedBy'
  /** column name */
  | 'usedTokens'
  /** column name */
  | 'wallpaperUrl'
  /** column name */
  | 'zaloId';

export type Users_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Users_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Users_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Users_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Users_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Users_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Users_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: Users_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Users_Var_Pop_Fields = {
  __typename?: 'users_var_pop_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Users_Var_Samp_Fields = {
  __typename?: 'users_var_samp_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Users_Variance_Fields = {
  __typename?: 'users_variance_fields';
  quotaTokens?: Maybe<Scalars['Float']['output']>;
  usedTokens?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _gt?: InputMaybe<Scalars['uuid']['input']>;
  _gte?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['uuid']['input']>;
  _lte?: InputMaybe<Scalars['uuid']['input']>;
  _neq?: InputMaybe<Scalars['uuid']['input']>;
  _nin?: InputMaybe<Array<Scalars['uuid']['input']>>;
};

export type MeFragment = (
  { id?: string | null | undefined, firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, phoneNumber?: string | null | undefined, email?: string | null | undefined, avatarUrl?: string | null | undefined, settings?: any | null | undefined, status?: string | null | undefined, createdAt?: string | null | undefined, createdBy?: string | null | undefined, updatedAt?: string | null | undefined, updatedBy?: string | null | undefined, facebookId?: string | null | undefined, linkedInId?: string | null | undefined, googleId?: string | null | undefined, wallpaperUrl?: string | null | undefined }
  & { __typename?: 'user_profile' }
);

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = (
  { user_profile: Array<(
    { id?: string | null | undefined, firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, phoneNumber?: string | null | undefined, email?: string | null | undefined, avatarUrl?: string | null | undefined, settings?: any | null | undefined, status?: string | null | undefined, createdAt?: string | null | undefined, createdBy?: string | null | undefined, updatedAt?: string | null | undefined, updatedBy?: string | null | undefined, facebookId?: string | null | undefined, linkedInId?: string | null | undefined, googleId?: string | null | undefined, wallpaperUrl?: string | null | undefined }
    & { __typename?: 'user_profile' }
  )> }
  & { __typename?: 'query_root' }
);

export type GetInfoUserByPkQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetInfoUserByPkQuery = (
  { users_by_pk?: (
    { id: string, firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, phoneNumber?: string | null | undefined, avatarUrl?: string | null | undefined }
    & { __typename?: 'users' }
  ) | null | undefined }
  & { __typename?: 'query_root' }
);

export type GetAwardDetailQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
  receiverId: Scalars['uuid']['input'];
}>;


export type GetAwardDetailQuery = (
  { awards_by_pk?: (
    { id: string, name: string, imageUrl?: string | null | undefined, receiverName?: string | null | undefined, status: string, createdAt: string, updatedAt?: string | null | undefined, createdBy?: string | null | undefined, updatedBy?: string | null | undefined, fileName?: string | null | undefined, slug?: string | null | undefined, createdUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, updatedUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, awardTags: Array<(
      { id: string, name: string, tagId?: string | null | undefined }
      & { __typename?: 'award_tags' }
    )>, receivers: Array<(
      { id: string, createdAt: string, firstClaim: boolean, claimStatusId?: string | null | undefined, requestStatusId?: string | null | undefined, requestReup?: boolean | null | undefined, claimStatus?: (
        { id: string, name?: any | null | undefined }
        & { __typename?: 'claim_status' }
      ) | null | undefined, receiver: (
        { displayName?: string | null | undefined, avatarUrl?: string | null | undefined }
        & { __typename?: 'users' }
      ) }
      & { __typename?: 'award_receivers' }
    )>, order: (
      { code: string, customerName: string, year: string }
      & { __typename?: 'orders' }
    ), posts: Array<(
      { id: string, requestModify?: boolean | null | undefined, userId: string, caption?: string | null | undefined, updatedAt: string, award: (
        { name: string, imageUrl?: string | null | undefined }
        & { __typename?: 'awards' }
      ), user: (
        { firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, avatarUrl?: string | null | undefined }
        & { __typename?: 'users' }
      ), media: Array<(
        { name?: string | null | undefined, url?: string | null | undefined, size?: number | null | undefined, mimeType?: string | null | undefined }
        & { __typename?: 'reference_files' }
      )> }
      & { __typename?: 'posts' }
    )> }
    & { __typename?: 'awards' }
  ) | null | undefined }
  & { __typename?: 'query_root' }
);

export type GetAwardByPkQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetAwardByPkQuery = (
  { awards_by_pk?: (
    { id: string, name: string, imageUrl?: string | null | undefined, receiverName?: string | null | undefined, status: string, createdAt: string, updatedAt?: string | null | undefined, createdBy?: string | null | undefined, updatedBy?: string | null | undefined, fileName?: string | null | undefined, createdUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, updatedUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, awardTags: Array<(
      { id: string, name: string, awardId: string }
      & { __typename?: 'award_tags' }
    )>, receivers: Array<(
      { id: string, createdAt: string, firstClaim: boolean, claimStatusId?: string | null | undefined, receiverId: string, claimStatus?: (
        { id: string, name?: any | null | undefined }
        & { __typename?: 'claim_status' }
      ) | null | undefined, receiver: (
        { displayName?: string | null | undefined, avatarUrl?: string | null | undefined }
        & { __typename?: 'users' }
      ) }
      & { __typename?: 'award_receivers' }
    )>, order: (
      { code: string, customerName: string, year: string }
      & { __typename?: 'orders' }
    ), posts: Array<(
      { id: string, userId: string, caption?: string | null | undefined, updatedAt: string, award: (
        { name: string, imageUrl?: string | null | undefined }
        & { __typename?: 'awards' }
      ), user: (
        { firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, avatarUrl?: string | null | undefined }
        & { __typename?: 'users' }
      ), media: Array<(
        { name?: string | null | undefined, url?: string | null | undefined, size?: number | null | undefined, mimeType?: string | null | undefined }
        & { __typename?: 'reference_files' }
      )> }
      & { __typename?: 'posts' }
    )> }
    & { __typename?: 'awards' }
  ) | null | undefined }
  & { __typename?: 'query_root' }
);

export type RequestClaimAwardMutationVariables = Exact<{
  form: RequestClaimAwardInput;
}>;


export type RequestClaimAwardMutation = (
  { requestClaimAward: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type ClaimAwardMutationVariables = Exact<{
  form: ClaimAwardInput;
}>;


export type ClaimAwardMutation = (
  { claimAward: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type GetAwardDetailForCheckQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetAwardDetailForCheckQuery = (
  { awards_by_pk?: (
    { id: string, claimStatusId?: string | null | undefined }
    & { __typename?: 'awards' }
  ) | null | undefined }
  & { __typename?: 'query_root' }
);

export type SearchAwardQueryVariables = Exact<{
  where: Awards_Bool_Exp;
  orderBy?: InputMaybe<Array<Awards_Order_By> | Awards_Order_By>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type SearchAwardQuery = (
  { awards: Array<(
    { id: string, name: string, imageUrl?: string | null | undefined, receiverName?: string | null | undefined, status: string, createdAt: string, updatedAt?: string | null | undefined, createdBy?: string | null | undefined, updatedBy?: string | null | undefined, fileName?: string | null | undefined, createdUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, updatedUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, receivers: Array<(
      { receiverId: string, createdAt: string, claimStatusId?: string | null | undefined, claimStatus?: (
        { id: string, name?: any | null | undefined }
        & { __typename?: 'claim_status' }
      ) | null | undefined, receiver: (
        { displayName?: string | null | undefined }
        & { __typename?: 'users' }
      ) }
      & { __typename?: 'award_receivers' }
    )>, order: (
      { code: string, customerName: string, year: string }
      & { __typename?: 'orders' }
    ), awardTags: Array<(
      { id: string, name: string, awardId: string }
      & { __typename?: 'award_tags' }
    )> }
    & { __typename?: 'awards' }
  )> }
  & { __typename?: 'query_root' }
);

export type GenerateAiStoryMutationVariables = Exact<{
  form: GenerateAiStoryInput;
}>;


export type GenerateAiStoryMutation = (
  { generateAIStory?: (
    { content: string }
    & { __typename?: 'GenerateAIStoryOutput' }
  ) | null | undefined }
  & { __typename?: 'mutation_root' }
);

export type GetPersonalAwardQueryVariables = Exact<{
  where: Awards_Bool_Exp;
  orderBy?: InputMaybe<Array<Awards_Order_By> | Awards_Order_By>;
  receiverId: Scalars['uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPersonalAwardQuery = (
  { awards: Array<(
    { id: string, name: string, imageUrl?: string | null | undefined, receiverName?: string | null | undefined, status: string, createdAt: string, updatedAt?: string | null | undefined, createdBy?: string | null | undefined, updatedBy?: string | null | undefined, fileName?: string | null | undefined, imageHeight?: number | null | undefined, imageWidth?: number | null | undefined, createdUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, updatedUser?: (
      { name: string }
      & { __typename?: 'system_users' }
    ) | null | undefined, receivers: Array<(
      { createdAt: string, claimStatusId?: string | null | undefined, claimStatus?: (
        { id: string, name?: any | null | undefined }
        & { __typename?: 'claim_status' }
      ) | null | undefined, receiver: (
        { avatarUrl?: string | null | undefined, displayName?: string | null | undefined }
        & { __typename?: 'users' }
      ) }
      & { __typename?: 'award_receivers' }
    )>, order: (
      { code: string, customerName: string, year: string }
      & { __typename?: 'orders' }
    ) }
    & { __typename?: 'awards' }
  )> }
  & { __typename?: 'query_root' }
);

export type RemoveAwardFromCornerMutationVariables = Exact<{
  form: RemoveAwardFromCornerInput;
}>;


export type RemoveAwardFromCornerMutation = (
  { removeAwardFromCorner: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type GetNotificationUserQueryVariables = Exact<{
  where: Notification_Users_Bool_Exp;
  orderBy?: InputMaybe<Array<Notification_Users_Order_By> | Notification_Users_Order_By>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetNotificationUserQuery = (
  { notification_users: Array<(
    { id: string, createdAt: string, updatedAt: string, createdBy: string, updatedBy?: string | null | undefined, status: string, title?: any | null | undefined, subtitle?: any | null | undefined, content?: any | null | undefined, referenceId: string, referenceTo?: string | null | undefined, exceptionType?: string | null | undefined, metadata?: any | null | undefined, userReads: Array<(
      { userId?: string | null | undefined, readAt?: string | null | undefined }
      & { __typename?: 'notification_user_reads' }
    )> }
    & { __typename?: 'notification_users' }
  )>, notification_users_aggregate: (
    { aggregate?: (
      { count: number }
      & { __typename?: 'notification_users_aggregate_fields' }
    ) | null | undefined }
    & { __typename?: 'notification_users_aggregate' }
  ) }
  & { __typename?: 'query_root' }
);

export type CountUnreadNotificationQueryVariables = Exact<{
  where: Notification_User_Reads_Bool_Exp;
}>;


export type CountUnreadNotificationQuery = (
  { notification_user_reads_aggregate: (
    { aggregate?: (
      { count: number }
      & { __typename?: 'notification_user_reads_aggregate_fields' }
    ) | null | undefined }
    & { __typename?: 'notification_user_reads_aggregate' }
  ) }
  & { __typename?: 'query_root' }
);

export type MarkNotificationAsReadMutationVariables = Exact<{
  where: Notification_User_Reads_Bool_Exp;
  set?: InputMaybe<Notification_User_Reads_Set_Input>;
}>;


export type MarkNotificationAsReadMutation = (
  { update_notification_user_reads?: (
    { affected_rows: number }
    & { __typename?: 'notification_user_reads_mutation_response' }
  ) | null | undefined }
  & { __typename?: 'mutation_root' }
);

export type CreatePostMutationVariables = Exact<{
  form: CreatePostInput;
}>;


export type CreatePostMutation = (
  { createPost: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type GetPostPaginationQueryVariables = Exact<{
  where: Posts_Bool_Exp;
  order_by?: InputMaybe<Array<Posts_Order_By> | Posts_Order_By>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPostPaginationQuery = (
  { posts: Array<(
    { id: string, awardId: string, userId: string, caption?: string | null | undefined, updatedAt: string, award: (
      { id: string, name: string, imageUrl?: string | null | undefined }
      & { __typename?: 'awards' }
    ), user: (
      { firstName?: string | null | undefined, lastName?: string | null | undefined, displayName?: string | null | undefined, avatarUrl?: string | null | undefined }
      & { __typename?: 'users' }
    ), media: Array<(
      { name?: string | null | undefined, url?: string | null | undefined, size?: number | null | undefined, mimeType?: string | null | undefined }
      & { __typename?: 'reference_files' }
    )> }
    & { __typename?: 'posts' }
  )>, posts_aggregate: (
    { aggregate?: (
      { count: number }
      & { __typename?: 'posts_aggregate_fields' }
    ) | null | undefined }
    & { __typename?: 'posts_aggregate' }
  ) }
  & { __typename?: 'query_root' }
);

export type GetNewsFeedQueryVariables = Exact<{
  form: FilterNewFeed;
}>;


export type GetNewsFeedQuery = (
  { getNewsFeed?: Array<(
    { id: string, userId: string, displayName: string, avatarUrl?: string | null | undefined, caption: string, privacyId: string, privacy: string, awardId: string, awardName: string, awardImageUrl: string, createdAt: string, duration: string, sharingUrl: string, media?: Array<(
      { name?: string | null | undefined, url?: string | null | undefined, mimeType?: string | null | undefined, size?: number | null | undefined }
      & { __typename?: 'MediaFile' }
    ) | null | undefined> | null | undefined, award?: (
      { id: string, awardTags?: Array<(
        { id: string, tagId?: string | null | undefined, name: string }
        & { __typename?: 'AwardTag' }
      )> | null | undefined }
      & { __typename?: 'Award' }
    ) | null | undefined }
    & { __typename?: 'PostResponse' }
  ) | null | undefined> | null | undefined }
  & { __typename?: 'query_root' }
);

export type ParseAwardSlugQueryVariables = Exact<{
  form: GetAwardFromSlugInput;
}>;


export type ParseAwardSlugQuery = (
  { getAwardFromSlug?: (
    { awardId?: string | null | undefined, receiverId?: string | null | undefined, awardDeleted?: boolean | null | undefined, receiverDeleted?: boolean | null | undefined }
    & { __typename?: 'GetAwardFromSlugResponse' }
  ) | null | undefined }
  & { __typename?: 'query_root' }
);

export type EditPostMutationVariables = Exact<{
  form: EditPostInput;
}>;


export type EditPostMutation = (
  { editPost?: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) | null | undefined }
  & { __typename?: 'mutation_root' }
);

export type GetTagListQueryVariables = Exact<{
  order_by: Array<Tags_Order_By> | Tags_Order_By;
}>;


export type GetTagListQuery = (
  { tags: Array<(
    { id: string, name: string }
    & { __typename?: 'tags' }
  )> }
  & { __typename?: 'query_root' }
);

export type UpsertAwardTagMutationVariables = Exact<{
  form: UpsertUserAwardTagInput;
}>;


export type UpsertAwardTagMutation = (
  { upsertUserAwardTag: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type GetConfigurationQueryVariables = Exact<{ [key: string]: never; }>;


export type GetConfigurationQuery = (
  { configurations: Array<(
    { key: string, name: string, value?: string | null | undefined }
    & { __typename?: 'configurations' }
  )> }
  & { __typename?: 'query_root' }
);

export type UpdateMeMutationVariables = Exact<{
  form: UpdateMeInput;
}>;


export type UpdateMeMutation = (
  { updateMe: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type GeneratedSignedUrlMutationVariables = Exact<{
  data: SignedUrlInput;
}>;


export type GeneratedSignedUrlMutation = (
  { generateSignedUrl?: (
    { urls?: Array<(
      { download?: string | null | undefined, upload?: string | null | undefined, object?: string | null | undefined }
      & { __typename?: 'SignedURL' }
    ) | null | undefined> | null | undefined }
    & { __typename?: 'SignedURLOutput' }
  ) | null | undefined }
  & { __typename?: 'mutation_root' }
);

export type DeletePersonalUserMutationVariables = Exact<{
  form: DeleteUserInput;
}>;


export type DeletePersonalUserMutation = (
  { actionDeleteUser: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);

export type DeleteMeMutationVariables = Exact<{ [key: string]: never; }>;


export type DeleteMeMutation = (
  { deleteMe: (
    { message: string }
    & { __typename?: 'MessageResponse' }
  ) }
  & { __typename?: 'mutation_root' }
);
