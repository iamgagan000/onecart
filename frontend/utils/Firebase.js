import { getAuth, GoogleAuthProvider } from "firebase/auth";

import { initializeApp } from "firebase/app";

const firebaseConfig = {
    apiKey: "AIzaSyAYdVYwD2BE3PcHuKht7ZIXJb7nNODu1kY",
    authDomain: "login-onecart-67755.firebaseapp.com",
    projectId: "login-onecart-67755",
    storageBucket: "login-onecart-67755.firebasestorage.app",
    messagingSenderId: "222965588667",
    appId: "1:222965588667:web:5c5c9a0ed08e90db6f3f9e"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };