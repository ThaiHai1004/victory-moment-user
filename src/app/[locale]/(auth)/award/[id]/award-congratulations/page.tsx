"use client";

import dynamic from "next/dynamic";

const AwardCongratulation = dynamic(() => import("../../../../../../components/common/AwardCongratulation"), {
  ssr: false,
});

const AwardCongratulationPage = () => <AwardCongratulation />;
export default AwardCongratulationPage;
