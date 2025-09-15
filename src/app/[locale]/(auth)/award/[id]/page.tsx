import AwardDetail from "@/components/layout/AwardDetail";
import { GetAwardByPkQueryVariables } from "@/data-access/generated/controller-types";
import { getAwardToCheck } from "@/utils/publicApi";
import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ClaimStatus } from "@/types/models/claim";

export default async function AwardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(CookiesKey.AccessToken)?.value;
  const token = JSON.parse(accessToken || "{}");
  const user = JSON.parse(cookieStore.get(CookiesKey.AuthUser)?.value || "{}");

  const createVariables = {
    id,
  } as GetAwardByPkQueryVariables;
  const award = await getAwardToCheck(createVariables, token.access_token);

  if (award) {
    const idsClaimed = (award.awards_by_pk?.receivers || []).map((it) => it.receiverId);
    if (idsClaimed.includes(user?.id || "")) {
      redirect(`/corner/${id}/${user?.id}`);
    }
    const isVerify = award?.awards_by_pk?.receivers.some((it) => it.claimStatusId === ClaimStatus.Verified);
    if (isVerify) {
      const awardVerify = award.awards_by_pk?.receivers.find((it) => it.claimStatusId === ClaimStatus.Verified);
      redirect(`/corner/${id}/${awardVerify?.receiverId}`);
    }
  }

  return <AwardDetail id={id} />;
}
