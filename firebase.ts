// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbTGSq2wNLWziDQ6pGK7AkjfNhjuap9w4",
  authDomain: "dropbox-bcbde.firebaseapp.com",
  projectId: "dropbox-bcbde",
  storageBucket: "dropbox-bcbde.appspot.com",
  messagingSenderId: "889412533537",
  appId: "1:889412533537:web:1b5037bbd326bbd5905260",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
