import { initializeApp } from "firebase/app";

import {
  getFirestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBE3qzN1WnPwpBdEIeha29mv9KKSvGf_ns",
  authDomain: "snehal-lifestyle.firebaseapp.com",
  projectId: "snehal-lifestyle",
  storageBucket: "snehal-lifestyle.firebasestorage.app",
  messagingSenderId: "58747169032",
  appId: "1:58747169032:web:95c7c501047da20a9764bd",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);