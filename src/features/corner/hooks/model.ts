import { GetPersonalAwardDocument } from "@/data-access/generated/controller-model-operations";
import { GetPersonalAwardQuery, GetPersonalAwardQueryVariables } from "@/data-access/generated/controller-types";
import * as Apollo from "@apollo/client";

export function useGetPersonalAwardQuery(
  options: Apollo.QueryHookOptions<GetPersonalAwardQuery, GetPersonalAwardQueryVariables>,
) {
  return Apollo.useQuery<GetPersonalAwardQuery, GetPersonalAwardQueryVariables>(GetPersonalAwardDocument, options);
}
