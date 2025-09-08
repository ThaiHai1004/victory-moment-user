import { GetPostPaginationQuery, GetPostPaginationQueryVariables } from "@/data-access/generated/controller-types";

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
    console.error(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: GetPostPaginationQuery; errors?: any };
  if (json.errors) {
    console.error("GraphQL errors:", json.errors);
    return null;
  }

  return json.data;
}
