// auth.js — responsável por login/logout e estado de autenticação

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

// ⚠️ Substitua pelos dados do seu Firebase (não deixe hardcoded em produção)
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO.firebaseapp.com",
  projectId: "gestinvest-83482",
  storageBucket: "gestinvest-83482.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Estado global de usuário
let currentUser = null;

export function loginWithGoogle() {
  return signInWithPopup(auth, provider);
}

export function logout() {
  return signOut(auth);
}

export function getCurrentUser() {
  return currentUser;
}

// Observa mudanças de login
onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (user) {
    console.log("Usuário logado:", user.uid);
    // Aqui você pode disparar carregamento inicial (ex: init.js)
  } else {
    console.log("Usuário deslogado");
  }
});
