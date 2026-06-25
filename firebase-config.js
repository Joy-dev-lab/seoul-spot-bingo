// Firebase 공개 설정 (웹앱 노출용 키 — 안전)
const firebaseConfig = {
  apiKey: "AIzaSyDGyIbJiVhNkNVwQfIpi3L_m6U2HlUE7cc",
  authDomain: "seoul-spot-bingo.firebaseapp.com",
  projectId: "seoul-spot-bingo",
  storageBucket: "seoul-spot-bingo.firebasestorage.app",
  messagingSenderId: "475129633479",
  appId: "1:475129633479:web:4893cf02747304a8903ce2"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
