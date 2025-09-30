import AwardDetail from "@/components/layout/AwardDetail";
import { GetAwardByPkQueryVariables } from "@/data-access/generated/controller-types";
import { getAwardToCheck } from "@/utils/publicApi";
import { CookiesKey } from "@/types/models";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ClaimStatus } from "@/types/models/claim";
import AwardPendingDialog from "@/features/corner/components/AwardPendingDialog";
import { getTokenInfo } from "@/utils/refreshToken";

export default async function AwardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cookieStore = await cookies();
  const accessToken = await getTokenInfo();
  const user = JSON.parse(cookieStore.get(CookiesKey.AuthUser)?.value || "{}");

  const createVariables = {
    id,
  } as GetAwardByPkQueryVariables;
  let isPending = false;
  const award = await getAwardToCheck(createVariables, accessToken?.access_token);

  if (award) {
    const idsClaimed = (award?.awards_by_pk?.receivers || []).map((it) => it?.receiverId);
    if (idsClaimed.includes(user?.id || "")) {
      redirect(`/corner/${id}/${user?.id}`);
    }
    const isVerify = (award?.awards_by_pk?.receivers || []).some((it) => it?.claimStatusId === ClaimStatus.Verified);
    if (isVerify) {
      const awardVerify = (award?.awards_by_pk?.receivers || []).find(
        (it) => it?.claimStatusId === ClaimStatus.Verified,
      );
      redirect(`/corner/${id}/${awardVerify?.receiverId}`);
    }

    // if ((award.awards_by_pk?.receivers || []).length > 1) {
    //   isPending = true;
    // }
  }

  return <div>{isPending ? <AwardPendingDialog open={true} /> : <AwardDetail id={id} />}</div>;
}
