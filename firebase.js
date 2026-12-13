import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAyiUwt0B3Li2UBXXVEcRsnuAUIiOB-sWY",
  authDomain: "rah-e-taleem.firebaseapp.com",
  databaseURL: "https://rah-e-taleem-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rah-e-taleem",
  storageBucket: "rah-e-taleem.firebasestorage.app",
  messagingSenderId: "1066706136685",
  appId: "1:1066706136685:web:15f2e6e8014e4756229964",
  measurementId: "G-V0JN0M69NF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
