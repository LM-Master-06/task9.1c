import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { getFirestore, doc, setDoc, updateDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCiDY-lgz0bXSqOFgbTzpLYx5BUAqrwUI4",
  authDomain: "p-d6db3.firebaseapp.com",
  projectId: "p-d6db3",
  storageBucket: "p-d6db3.appspot.com", // Fixed value here
  messagingSenderId: "198076487419",
  appId: "1:198076487419:web:bf6439260eb6485b1b425e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const signupwithemailandpassword = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const loginwithemailandpassword = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const createUserDoc = async (user, extraData = {}) => {
  if (!user) return;
  const userRef = doc(db, "users", user.uid);
  await setDoc(userRef, {
    email: user.email,
    ...extraData,
  });
};

export { doc, updateDoc };