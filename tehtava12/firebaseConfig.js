// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEsREnoHtXZedYexLgwvH86cQqF7yxte4",
  authDomain: "ostoslista12.firebaseapp.com",
  databaseURL: "https://ostoslista12-default-rtdb.firebaseio.com",
  projectId: "ostoslista12",
  storageBucket: "ostoslista12.firebasestorage.app",
  messagingSenderId: "332570195349",
  appId: "1:332570195349:web:f96a52b3ddab74450df29c"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);