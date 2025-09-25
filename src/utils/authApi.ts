import { GetMeQuery, UpdateMeInput } from "@/data-access/generated/controller-types";
import { StatusApiCode } from "@/types/auth/auth";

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
    phoneNumber
    email
    avatarUrl
    status
    createdAt
    createdBy
    updatedAt
    updatedBy
    settings
    facebookId
    linkedInId
    googleId
    __typename
  }
`;

const UPDATE_ME = `
mutation UpdateMe($form: UpdateMeInput!) {
  updateMe(form: $form) {
    message
  }
}`;

export async function fetchMe(token?: string): Promise<GetMeQuery | null | number> {
  console.log("token ====>", token);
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
  if (json.errors) {
    console.error("GraphQL errors:", json.errors);
    return StatusApiCode.Unauthorized;
  }

  return json.data;
}

export async function updateMe(
  token: string,
  data: Partial<UpdateMeInput>,
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_CONTROLLER_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        query: `
          mutation UpdateMe($form: UpdateMeInput!) {
            updateMe(form: $form) {
              message
              __typename
            }
          }
        `,
        variables: { form: data },
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`GraphQL request failed: ${res.status}`);
      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const json = await res.json();

    if (json.errors) {
      console.error("GraphQL errors:", json.errors);
      return {
        success: false,
        error: json.errors[0]?.message || "Unknown GraphQL error",
      };
    }

    return {
      success: true,
      message: json.data?.updateMe?.message,
    };
  } catch (error) {
    console.error("Update me error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}
