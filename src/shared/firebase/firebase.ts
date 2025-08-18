import { FirebaseApp, FirebaseOptions, getApps, initializeApp } from "@firebase/app";

const GetFirebaseApp = (options?: FirebaseOptions, name?: string): FirebaseApp => {
  const clientCredentials = options ?? {
    apiKey: String(process.env["NEXT_PUBLIC_FIREBASE_API_KEY"]),
    authDomain: String(process.env["NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"]),
    projectId: String(process.env["NEXT_PUBLIC_FIREBASE_PROJECT_ID"]),
    storageBucket: String(process.env["NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"]),
    messagingSenderId: String(process.env["NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"]),
    appId: String(process.env["NEXT_PUBLIC_FIREBASE_APP_ID"]),
  };

  const apps = getApps();

  if (apps.length > 0) {
    if (!name) {
      return apps[0];
    }

    const appByName = apps.find((app) => app.name === name);

    if (appByName) {
      return appByName;
    }
  }

  const app = initializeApp(clientCredentials, name);

  return app;
};

export default GetFirebaseApp;
