import CreateNewUser from "@/components/layout/CreateNewUser";
import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";

export default async function CreateNewUserPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(CookiesKey.AccessToken)?.value;
  return <CreateNewUser accessToken={JSON.parse(accessToken || "{}")} />;
}
