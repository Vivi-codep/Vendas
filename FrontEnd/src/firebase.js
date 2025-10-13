// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider, signInWithPopup, signOut} from "firebase/auth";    
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnSWlf2G7XFliASg26QUuCUdnqdTvYGO8",
  authDomain: "conta-4393f.firebaseapp.com",
  projectId: "conta-4393f",
  storageBucket: "conta-4393f.firebasestorage.app",
  messagingSenderId: "921531320599",
  appId: "1:921531320599:web:5e3e8238b52eba471a4f52",
  measurementId: "G-FX5L4XTHLJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

//Provedor Google

const googleProvider = new GoogleAuthProvider();  

//funcao login popup
async function signInWithGooglePopup(){ 
    try{
        const result = await signInWithPopup(auth, googleProvider);
        return result.user
    }catch(error){
        throw error;
    }
}

//funcao para logout
async function logout(){
    await signOut(auth);
}

export {auth,googleProvider, signInWithGooglePopup, logout};