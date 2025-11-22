import {
  Awards_Bool_Exp,
  GetAwardByPkQuery,
  GetAwardByPkQueryVariables,
  GetPostPaginationQuery,
  GetPostPaginationQueryVariables,
  ParseAwardSlugQuery,
  SearchAwardQuery,
} from "@/data-access/generated/controller-types";

const GET_POSTS_QUERY = `query GetPostPagination($where: posts_bool_exp!, $order_by: [posts_order_by!], $offset: Int, $limit: Int) {
  posts(where: $where, order_by: $order_by, offset: $offset, limit: $limit) {
    id
    award {
      name
      imageUrl
    }
    userId
    user {
      firstName
      lastName
      displayName
      avatarUrl
    }
    caption
    updatedAt
    media {
      name
      url
      size
      mimeType
    }
  }
  posts_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
`;

const GET_AWARD_TO_CHECK = `query GetAwardToCheck($id: uuid!) {
  awards_by_pk(id: $id) {
    id
    receivers {
      claimStatusId
      receiverId
    }
  }
}
`;

const GET_AWARD_BY_PK_FOR_SEO = `query GetAwardByPkForSeo($id: uuid!) {
  awards_by_pk(id: $id) {
    id
    name
    imageUrl
    order {
      code
      year
    }
    posts {
      id
      user {
        firstName
        lastName
        displayName
        avatarUrl
      }
      caption
      media {
        url
      }
    }
  }
}
`;

const PARSE_AWARD_SLUG = `query ParseAwardSlug($form: GetAwardFromSlugInput!) {
  getAwardFromSlug(form: $form) {
    awardId
    receiverId
    awardDeleted
    receiverDeleted
  }
}
`;

export async function getPostPagination(
  variables: GetPostPaginationQueryVariables,
  token?: string,
): Promise<GetPostPaginationQuery | null> {
  const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      platform: "web",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query: GET_POSTS_QUERY,
      variables,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.log(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: GetPostPaginationQuery; errors?: any };
  if (json.errors) {
    console.log("GraphQL errors:", json.errors);
    return null;
  }

  return json.data;
}

export async function getAwardToCheck(
  variables: GetAwardByPkQueryVariables,
  token?: string,
): Promise<GetAwardByPkQuery | null> {
  const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      platform: "web",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query: GET_AWARD_TO_CHECK,
      variables,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: GetPostPaginationQuery; errors?: any };
  if (json.errors) {
    console.log("GraphQL errors:", json.errors);
    return null;
  }

  return json.data;
}

export async function getAwardByPkForSeo(
  variables: GetAwardByPkQueryVariables,
  token?: string,
): Promise<GetAwardByPkQuery | null> {
  const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      platform: "web",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query: GET_AWARD_BY_PK_FOR_SEO,
      variables,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: GetPostPaginationQuery; errors?: any };
  if (json.errors) {
    console.log("GraphQL errors:", json.errors);
    return null;
  }

  return json.data;
}

export async function parseAwardSlug(variables: any, token?: string): Promise<ParseAwardSlugQuery | null> {
  const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      platform: "web",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query: PARSE_AWARD_SLUG,
      variables,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: ParseAwardSlugQuery; errors?: any };
  if (json.errors) {
    console.log("GraphQL errors:", json.errors);
    return null;
  }

  return json.data;
}
