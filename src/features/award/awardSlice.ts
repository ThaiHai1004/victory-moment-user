import { GetAwardDetailQuery } from "@/data-access/generated/controller-types";
import { createSlice } from "@reduxjs/toolkit";

type AwardState = {
  claimedAward: GetAwardDetailQuery | null;
};

const initialState: AwardState = {
  claimedAward: null,
};

const awardSlice = createSlice({
  name: "awardSlice",
  initialState,
  reducers: {
    setAward(state, action: { payload: GetAwardDetailQuery | null }) {
      state.claimedAward = action.payload;
    },
  },
});

export default awardSlice;
