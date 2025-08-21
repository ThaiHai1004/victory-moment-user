import { setCookieTokenOnServer, setProfileCookieOnServer } from "@/app/actions";
import { setAccessToken } from "@/graphql/jwt/storage";
import { END_POINT_LOGIN_FACEBOOK, END_POINT_LOGIN_GOOGLE, END_POINT_LOGIN_LINKEDIN } from "@/types/auth/api";
import { fetchMe } from "@/utils/authApi";
import NextAuth, { NextAuthOptions } from "next-auth";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";
import LinkedInProvider from "next-auth/providers/linkedin";

console.log("Check NextAuth Environment Status:", {
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || "Not set",
  FACEBOOK_CLIENT_ID: process.env.FACEBOOK_CLIENT_ID ? process.env.FACEBOOK_CLIENT_ID : "✗ Missing",
  FACEBOOK_CLIENT_SECRET: process.env.FACEBOOK_CLIENT_SECRET ? process.env.FACEBOOK_CLIENT_SECRET : "✗ Missing",
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ? "✓" : "✗ Missing",
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ? "✓" : "✗ Missing",
  LINKEDIN_CLIENT_ID: process.env.LINKEDIN_CLIENT_ID ? "✓" : "✗ Missing",
  LINKEDIN_CLIENT_SECRET: process.env.LINKEDIN_CLIENT_SECRET ? "✓" : "✗ Missing",
});

const handleSocialLogin = async (provider: "linkedin" | "facebook" | "google", accessToken: string) => {
  try {
    // Map endpoint theo provider
    const endpoints: Record<typeof provider, string> = {
      linkedin: END_POINT_LOGIN_LINKEDIN,
      facebook: END_POINT_LOGIN_FACEBOOK,
      google: END_POINT_LOGIN_GOOGLE,
    };

    const result = await fetch(endpoints[provider], {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ accessToken }),
    });

    const data = await result.json();

    // Lưu access token vào client
    setAccessToken({
      access_token: data.accessToken,
      refresh_token: data.refreshToken,
      expires_in: data.expiresIn,
    });

    // Lấy profile
    const profile = await fetchMe(data.accessToken);
    console.log(`[${provider}] profile =============>`, profile);

    if (typeof profile !== "number" && profile?.user_profile) {
      await setProfileCookieOnServer(profile.user_profile[0]);
    }

    // Lưu token vào cookie server
    await setCookieTokenOnServer(data);
  } catch (error) {
    console.error(`[${provider}] login error`, error);
  }
};

const authOptions: NextAuthOptions = {
  providers: [
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "public_profile,email",
          response_type: "code",
        },
      },
      profile(profile) {
        return {
          id: profile.id,
          name: profile.name,
          image: profile.picture?.data?.url ?? null,
          email: profile.email,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          response_type: "code",
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          image: profile.picture ?? null,
        };
      },
    }),
    LinkedInProvider({
      id: "linkedin",
      name: "LinkedIn",
      issuer: "https://www.linkedin.com",
      wellKnown: "https://www.linkedin.com/oauth/.well-known/openid-configuration",
      clientId: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      authorization: {
        url: "https://www.linkedin.com/oauth/v2/authorization",
        params: {
          scope: "openid profile email",
          response_type: "code",
        },
      },
      // issuer: "https://www.linkedin.com",
      // jwks_endpoint: "https://www.linkedin.com/oauth/openid/jwks",
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
        };
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  // useSecureCookies: true,
  // cookies: {
  //   sessionToken: {
  //     name: "__Secure-next-auth.session-token",
  //     options: { httpOnly: true, sameSite: "lax", path: "/", secure: true },
  //   },
  //   callbackUrl: {
  //     name: "__Secure-next-auth.callback-url",
  //     options: { sameSite: "lax", path: "/", secure: true },
  //   },
  //   csrfToken: {
  //     name: "__Host-next-auth.csrf-token",
  //     options: { httpOnly: true, sameSite: "lax", path: "/", secure: true },
  //   },
  // },
  callbacks: {
    async redirect({ url, baseUrl }) {
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
    async session({ session, token }) {
      return session;
    },
    async jwt({ token, account }) {
      if (account) token.accessToken = account.access_token;
      if (account?.provider) {
        await handleSocialLogin(account.provider as "linkedin" | "facebook" | "google", token.accessToken as string);
      }
      return token;
    },
  },
  debug: true,
  // logger: {
  //   error(code, metadata) {
  //     console.error("AUTH ERROR", code, metadata);
  //   },
  //   warn(code) {
  //     console.warn("AUTH WARN", code);
  //   },
  //   debug(code, metadata) {
  //     console.log("AUTH DEBUG", code, metadata);
  //   },
  // },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
