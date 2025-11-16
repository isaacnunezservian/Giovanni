// admin/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Configuración de Firebase para la aplicación web
const firebaseConfig = {
  apiKey: "AIzaSyAQUkrJITqnOkVSxCtbHfGiGbufSGIE8WQ",
  authDomain: "digital-menu-4e904.firebaseapp.com",
  projectId: "digital-menu-4e904",
  storageBucket: "digital-menu-4e904.firebasestorage.app",
  messagingSenderId: "703031508575",
  appId: "1:703031508575:web:9861f498f82420862fa5ea"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta los módulos que usarás
export const auth = getAuth(app);
export const db = getFirestore(app);
