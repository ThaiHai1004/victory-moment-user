import { Privacy, Reference_Files, Reference_Files_Aggregate, Scalars } from "@/data-access/generated/controller-types";

export type INewFeed = {
  id: Scalars["uuid"]["output"];
  userId: Scalars["uuid"]["output"];
  displayName: Scalars["String"]["output"];
  avatarUrl: Scalars["String"]["output"];
  caption: Scalars["String"]["output"];
  privacy: Privacy;
  privacyId: Scalars["String"]["output"];
  media: Array<Reference_Files>;
  media_aggregate: Reference_Files_Aggregate;
  awardId: Scalars["uuid"]["output"];
  awardName: Scalars["String"]["output"];
  awardImageUrl: Scalars["String"]["output"];
  createdAt: Scalars["timestamptz"]["output"];
  duration: Scalars["String"]["output"];
  sharingUrl: Scalars["String"]["output"];
  award: {
    id: Scalars["uuid"]["output"];
    awardTags: Array<{
      id: Scalars["uuid"]["output"];
      tagId: Scalars["uuid"]["output"];
      name: Scalars["String"]["output"];
    }>;
  };
};
