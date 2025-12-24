import { deleteProfileCookie } from "@/app/actions";
import { deleteAccessToken } from "@/graphql/jwt/storage";
import { AuthUser } from "@/store/types";
import { createSlice } from "@reduxjs/toolkit";

type AuthState = {
  current: AuthUser | null;
};

const initialState: AuthState = {
  current: null,
};

const authSlice = createSlice({
  name: "authUser",
  initialState,
  reducers: {
    setProfile(state, action: { payload: AuthUser | null }) {
      state.current = action.payload;
      // setCookie(CookiesKey.AuthUser, action.payload, {
      //   ...(process.env.NEXT_PUBLIC_ENV === ENV_PROD
      //     ? {
      //         httpOnly: true,
      //         sameSite: "none",
      //       }
      //     : {}),
      //   expires: cookieExpires,
      // });

      // setProfileCookie(action.payload);
    },
    logout(state) {
      state.current = null;
      deleteAccessToken();
      deleteProfileCookie();
      // deleteCookie(CookiesKey.AccessToken);
      // deleteProfileCookie();
      // if (typeof window !== 'undefined') {
      //   fetch('/api/auth/logout', {
      //     method: 'POST',
      //   }).catch(console.error);
      // }
    },
  },
});

export default authSlice;
