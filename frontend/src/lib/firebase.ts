
import {
    initializeApp,
    getApps,
    getApp,
} from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey:
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim(),

    authDomain:
        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,

    projectId:
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,

    storageBucket:
        process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,

    messagingSenderId:
        process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,

    appId:
        process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Validate Firebase configuration.

if (!firebaseConfig.apiKey) {
    throw new Error(
        "Firebase API key is missing. Check frontend/.env.local."
    );
}

if (!firebaseConfig.projectId || !firebaseConfig.appId) {
    throw new Error(
        "Firebase project configuration is incomplete."
    );
}

// Independent customer Firebase application.

export const customerApp = getApps().some(
    (app) => app.name === "pronto-customer"
)
    ? getApp("pronto-customer")
    : initializeApp(
          firebaseConfig,
          "pronto-customer"
      );

// Independent employee Firebase application.

export const agentApp = getApps().some(
    (app) => app.name === "pronto-agent"
)
    ? getApp("pronto-agent")
    : initializeApp(
          firebaseConfig,
          "pronto-agent"
      );

// Customer authentication and database.

export const customerAuth = getAuth(customerApp);
export const customerDb = getFirestore(customerApp);

// Employee authentication and database.

export const agentAuth = getAuth(agentApp);
export const agentDb = getFirestore(agentApp);

// Backward compatibility.

export const auth = customerAuth;
export const db = customerDb;

export default customerApp;
