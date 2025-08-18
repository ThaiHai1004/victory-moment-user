import NextAuth, { NextAuthOptions } from 'next-auth';
import FacebookProvider from 'next-auth/providers/facebook';
import GoogleProvider from 'next-auth/providers/google';
import LinkedInProvider from 'next-auth/providers/linkedin';

console.log('Check NextAuth Environment Status:', {
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'Not set',
  FACEBOOK_CLIENT_ID: process.env.FACEBOOK_CLIENT_ID ? '✓' : '✗ Missing',
  FACEBOOK_CLIENT_SECRET: process.env.FACEBOOK_CLIENT_SECRET ? '✓' : '✗ Missing',
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ? '✓' : '✗ Missing',
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ? '✓' : '✗ Missing',
  LINKEDIN_CLIENT_ID: process.env.LINKEDIN_CLIENT_ID ? '✓' : '✗ Missing',
  LINKEDIN_CLIENT_SECRET: process.env.LINKEDIN_CLIENT_SECRET ? '✓' : '✗ Missing',
  SECRET: process.env.SECRET ? '✓' : '✗ Missing',
});

const authOptions: NextAuthOptions = {
  providers: [
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'public_profile',
          response_type: 'code',
        },
      },
      profile(profile) {
        return {
          id: profile.id,
          name: profile.name,
          image: profile.picture?.data?.url ?? null,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          response_type: 'code',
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
      id: 'linkedin',
      name: 'LinkedIn',
      clientId: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      authorization: {
        url: 'https://www.linkedin.com/oauth/v2/authorization',
        params: {
          scope: 'openid profile email',
          response_type: 'code',
          redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/linkedin`,
        },
      },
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
  secret: process.env.SECRET,
  session: { strategy: 'jwt' },
  useSecureCookies: true,
  cookies: {
    sessionToken: {
      name: '__Secure-next-auth.session-token',
      options: { httpOnly: true, sameSite: 'lax', path: '/', secure: true },
    },
    callbackUrl: {
      name: '__Secure-next-auth.callback-url',
      options: { sameSite: 'lax', path: '/', secure: true },
    },
    csrfToken: {
      name: '__Host-next-auth.csrf-token',
      options: { httpOnly: true, sameSite: 'lax', path: '/', secure: true },
    },
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      console.log('redirect -> url:', url, 'baseUrl:', baseUrl);
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
    async session({ session, token }) {
      console.log('session:', session, 'token:', token);
      return session;
    },
    async jwt({ token, account }) {
      if (account) token.accessToken = account.access_token;
      console.log('jwt token:', token);
      return token;
    },
  },
  debug: true,
  logger: {
    error(code, metadata) {
      console.error('AUTH ERROR', code, metadata);
    },
    warn(code) {
      console.warn('AUTH WARN', code);
    },
    debug(code, metadata) {
      console.log('AUTH DEBUG', code, metadata);
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
