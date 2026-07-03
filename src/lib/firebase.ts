import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig } from "./weddingInfo";

let app: FirebaseApp | undefined;
let db: Firestore | undefined;

// Firebase는 클라이언트 환경(브라우저)에서만 초기화합니다.
export function getFirebaseDb(): Firestore {
  if (!app) {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  }
  if (!db) {
    db = getFirestore(app);
  }
  return db;
}
