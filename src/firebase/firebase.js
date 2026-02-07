import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
 

const firebaseConfig = {
    apiKey: "AIzaSyBiXAQsgWo0RGbKx08QkoJagnU_LG5g1YE",
    authDomain: "blogplatform-72149.firebaseapp.com",
    projectId: "blogplatform-72149",
    storageBucket: "blogplatform-72149.firebasestorage.app",
    messagingSenderId: "238437696292",
    appId: "1:238437696292:web:a0bbd07f207ee9e677a9b1",
    measurementId: "G-ZHEBFN17LR",
    databaseURL: "https://blogplatform-72149-default-rtdb.firebaseio.com/"
};
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
 