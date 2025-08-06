import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyA_2DhSEHqCPsRVVMxdNO_3urVTK-0wTLY",
    authDomain: "webbancoffee.firebaseapp.com",
    projectId: "webbancoffee",
    storageBucket: "webbancoffee.firebasestorage.app",
    messagingSenderId: "76581341924",
    appId: "1:76581341924:web:d3f7d60570a7fff2fabaf1"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db }