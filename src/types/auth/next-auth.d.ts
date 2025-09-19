// types/next-auth.d.ts
import { DefaultSession } from "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      id: string;
      name: string;
      type: "oauth" | "email" | "credentials";
      email: string;
      image: string;
    } & DefaultSession["user"];
    isNewUser?: boolean;
    authMethod?: string;
    sub?: string;
    accessTokenProvider?: string;
  }

  interface User {
    id: string;
  }

  interface Account {
    provider: "facebook";
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    id: string;
    isNewUser?: boolean;
    authMethod?: string;
  }
}
