import "server-only";
import * as admin from "firebase-admin";

export async function initAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Use the entire service account JSON encoded in Base64
  if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
    try {
      const jsonString = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf-8');
      const serviceAccount = JSON.parse(jsonString);
      
      return admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (e) {
      console.error("Failed to initialize Firebase Admin from FIREBASE_SERVICE_ACCOUNT_BASE64", e);
      throw e;
    }
  }

  throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_BASE64 in env");
}