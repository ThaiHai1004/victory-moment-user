import { GetMeQuery } from "@/data-access/generated/controller-types";
import { END_POINT_REFRESH_TOKEN } from "@/types/auth/api";
import { IRefreshTokenResponse, StatusApiCode } from "@/types/auth/auth";

const PUBLIC_ROUTES = ["/login"];

const GET_ME_QUERY = `
  query GetMe {
    user_profile {
      ...Me
      __typename
    }
  }

  fragment Me on user_profile {
    id
    firstName
    lastName
    displayName
    email
    avatarUrl
    status
    createdAt
    createdBy
    updatedAt
    updatedBy
    settings
    facebookId
    linkedinId
    googleId
    __typename
  }
`;

export async function fetchMe(token?: string): Promise<GetMeQuery | null | number> {
  const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ query: GET_ME_QUERY }),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`GraphQL request failed: ${res.status}`);
    return null;
  }

  const json = (await res.json()) as { data: GetMeQuery; errors?: any };
  console.log("json", json);
  if (json.errors) {
    console.error("GraphQL errors:", json.errors);
    return StatusApiCode.Unauthorized;
  }

  return json.data;
}

export async function fetchRefreshToken(token?: string): Promise<IRefreshTokenResponse | null> {
  const res = await fetch(END_POINT_REFRESH_TOKEN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken: token! }),
  });

  if (!res.ok) {
    console.error(`Refresh token failed: ${res.status}`);
    return null;
  }

  const json = await res.json();
  if (json.errors) {
    console.error("Errors:", json.errors);
    return null;
  }

  return json;
}
