import authSlice from "@/features/auth/authSlice";
import awardSlice from "@/features/award/awardSlice";
import { notificationSlice } from "@/features/notifications/notificationSlice";
import { combineReducers, configureStore } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  authUser: authSlice.reducer,
  award: awardSlice.reducer,
  notification: notificationSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export function makeStore(preloadedState?: any) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
