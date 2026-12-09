
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAD8LT4GCOa2fnITQE0H2WFpkMOVR_DOlA",
  authDomain: "simka-shop-1d2fa.firebaseapp.com",
  projectId: "simka-shop-1d2fa",
  storageBucket: "simka-shop-1d2fa.firebasestorage.app",
  messagingSenderId: "701906710643",
  appId: "1:701906710643:web:35b4120e7a434756203a06"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
