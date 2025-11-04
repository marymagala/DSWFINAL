
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyAra9lUHoVsdDFwclw0yJhp41gySnlBu8A",
  authDomain: "hotelbookings-6e7a4.firebaseapp.com",
  projectId: "hotelbookings-6e7a4",
  storageBucket: "hotelbookings-6e7a4.firebasestorage.app",
  messagingSenderId: "347769215043",
  appId: "1:347769215043:web:be3be8a15c23351ae09cf6",
  measurementId: "G-XHMP4QMGW0"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);